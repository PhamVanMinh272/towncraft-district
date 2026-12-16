import React, { useEffect, useState } from 'react';
import { Building2 } from 'lucide-react';
import { extractTransparentSprite } from '../utils/spriteTransparency';

interface TransparentSpriteProps {
  src: string;
  alt: string;
  className?: string;
  transparent?: boolean;
  style?: React.CSSProperties;
}

export const TransparentSprite: React.FC<TransparentSpriteProps> = ({
  src,
  alt,
  className = '',
  transparent = true,
  style,
}) => {
  const [resolvedSrc, setResolvedSrc] = useState<string>(src);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let active = true;
    if (!transparent) {
      setResolvedSrc(src);
      setStatus('ready');
      return;
    }

    setStatus('loading');
    extractTransparentSprite(src)
      .then((cutoutUrl) => {
        if (active) {
          setResolvedSrc(cutoutUrl);
          setStatus('ready');
        }
      })
      .catch(() => {
        if (active) {
          setResolvedSrc(src);
          setStatus('ready');
        }
      });

    return () => {
      active = false;
    };
  }, [src, transparent]);

  if (status === 'error') {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-xl border border-stone-200 bg-stone-100/80 p-4 text-center text-stone-500 ${className}`}
        style={style}
      >
        <Building2 className="h-8 w-8 mb-1.5 text-stone-400" />
        <span className="text-xs font-medium text-stone-600">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setStatus('error')}
      className={`select-none transition-opacity duration-200 ${
        status === 'loading' && transparent ? 'opacity-70' : 'opacity-100'
      } ${className}`}
      style={style}
      draggable={false}
    />
  );
};
