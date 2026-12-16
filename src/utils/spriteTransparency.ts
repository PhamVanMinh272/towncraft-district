const spriteCache = new Map<string, string>();
const pendingCache = new Map<string, Promise<string>>();

/**
 * Removes exterior white studio background from a generated JPG sprite
 * using edge-seeded flood-fill + anti-aliased edge feathering.
 * Preserves interior white details (e.g., white walls, signs, window glass).
 */
export async function extractTransparentSprite(src: string): Promise<string> {
  const cached = spriteCache.get(src);
  if (cached) return cached;

  const existingPromise = pendingCache.get(src);
  if (existingPromise) return existingPromise;

  const promise = new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        if (!w || !h) {
          reject(new Error('Image has zero dimensions'));
          return;
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          reject(new Error('Canvas 2D context unavailable'));
          return;
        }

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        const total = w * h;
        const visited = new Uint8Array(total);
        const isBackground = new Uint8Array(total);

        const isNearWhite = (idx: number): boolean => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const lum = (r + g + b) / 3;
          return lum >= 234 && maxC - minC <= 24;
        };

        // Pre-allocated typed queue for fast BFS flood fill from all 4 borders
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const trySeed = (idx: number) => {
          if (visited[idx]) return;
          visited[idx] = 1;
          if (isNearWhite(idx)) {
            isBackground[idx] = 1;
            queue[tail++] = idx;
          }
        };

        for (let x = 0; x < w; x++) {
          trySeed(x);
          trySeed((h - 1) * w + x);
        }
        for (let y = 0; y < h; y++) {
          trySeed(y * w);
          trySeed(y * w + (w - 1));
        }

        while (head < tail) {
          const curr = queue[head++];
          const cx = curr % w;
          const cy = (curr - cx) / w;

          if (cx > 0) {
            const left = curr - 1;
            if (!visited[left]) {
              visited[left] = 1;
              if (isNearWhite(left)) {
                isBackground[left] = 1;
                queue[tail++] = left;
              }
            }
          }
          if (cx < w - 1) {
            const right = curr + 1;
            if (!visited[right]) {
              visited[right] = 1;
              if (isNearWhite(right)) {
                isBackground[right] = 1;
                queue[tail++] = right;
              }
            }
          }
          if (cy > 0) {
            const up = curr - w;
            if (!visited[up]) {
              visited[up] = 1;
              if (isNearWhite(up)) {
                isBackground[up] = 1;
                queue[tail++] = up;
              }
            }
          }
          if (cy < h - 1) {
            const down = curr + w;
            if (!visited[down]) {
              visited[down] = 1;
              if (isNearWhite(down)) {
                isBackground[down] = 1;
                queue[tail++] = down;
              }
            }
          }
        }

        // Apply alpha mask and gentle edge-fringe feathering on pixels adjacent to background
        for (let i = 0; i < total; i++) {
          const p = i * 4;
          if (isBackground[i]) {
            data[p + 3] = 0;
            continue;
          }

          const x = i % w;
          const y = (i - x) / w;
          const touchesBg =
            (x > 0 && isBackground[i - 1]) ||
            (x < w - 1 && isBackground[i + 1]) ||
            (y > 0 && isBackground[i - w]) ||
            (y < h - 1 && isBackground[i + w]);

          if (touchesBg) {
            const r = data[p];
            const g = data[p + 1];
            const b = data[p + 2];
            const lum = (r + g + b) / 3;
            const sat = Math.max(r, g, b) - Math.min(r, g, b);
            if (lum > 205 && sat < 28) {
              const t = Math.max(0, Math.min(1, (240 - lum) / 42));
              data[p + 3] = Math.round(t * 255);
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);

        // Trim transparent outer margins slightly so sprites align cleanly
        let minX = w;
        let minY = h;
        let maxX = 0;
        let maxY = 0;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const alpha = data[(y * w + x) * 4 + 3];
            if (alpha > 12) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        let resultUrl: string;
        if (maxX > minX && maxY > minY) {
          const pad = 8;
          const sx = Math.max(0, minX - pad);
          const sy = Math.max(0, minY - pad);
          const sw = Math.min(w - sx, maxX - minX + 1 + pad * 2);
          const sh = Math.min(h - sy, maxY - minY + 1 + pad * 2);

          const trimmedCanvas = document.createElement('canvas');
          trimmedCanvas.width = sw;
          trimmedCanvas.height = sh;
          const tCtx = trimmedCanvas.getContext('2d');
          if (tCtx) {
            tCtx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
            resultUrl = trimmedCanvas.toDataURL('image/png');
          } else {
            resultUrl = canvas.toDataURL('image/png');
          }
        } else {
          resultUrl = canvas.toDataURL('image/png');
        }

        spriteCache.set(src, resultUrl);
        resolve(resultUrl);
      } catch (err) {
        reject(err);
      }
    };

    img.onerror = () => reject(new Error(`Failed to load sprite: ${src}`));
    img.src = src;
  });

  pendingCache.set(src, promise);
  return promise;
}

export function triggerFileDownload(url: string, filename: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function downloadTransparentPng(src: string, filename: string): Promise<void> {
  const pngDataUrl = await extractTransparentSprite(src);
  triggerFileDownload(pngDataUrl, filename.endsWith('.png') ? filename : `${filename}.png`);
}
