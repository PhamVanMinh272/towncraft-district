import React, { useState } from 'react';
import { Download, MapPin } from 'lucide-react';
import { DISTRICT_BLOCKS, PROP_CATALOG } from '../data/districtData';
import { TransparentSprite } from './TransparentSprite';
import { ModularPropSvg } from './ModularPropSvg';
import { downloadTransparentPng, triggerFileDownload } from '../utils/spriteTransparency';

interface AssetLibrarySectionProps {
  selectedBlockId: string;
  onInspectBlock: (blockId: string) => void;
}

export const AssetLibrarySection: React.FC<AssetLibrarySectionProps> = ({
  selectedBlockId,
  onInspectBlock,
}) => {
  const [showCutouts, setShowCutouts] = useState(true);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleDownloadAsset = async (
    id: string,
    src: string,
    assetName: string
  ) => {
    setDownloadingId(id);
    try {
      if (showCutouts) {
        await downloadTransparentPng(src, `${assetName}_transparent.png`);
      } else {
        triggerFileDownload(src, `${assetName}.jpg`);
      }
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDownloadPropSvg = (kind: string, containerId: string) => {
    const el = document.getElementById(containerId);
    const svg = el?.querySelector('svg');
    if (!svg) return;
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svg);
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    triggerFileDownload(url, `prop_${kind}.svg`);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="space-y-12">
      {/* Generated 2.5D Hero Buildings & Scenes */}
      <section id="asset-kit" className="scroll-mt-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-stone-900 text-balance">
              Generated Location Assets
            </h2>
            <p className="mt-1 text-sm text-stone-600 max-w-2xl">
              Six cohesive 2.5D illustrated buildings and greenspaces matched to your original map blocks. Export as transparent PNG sprites or original high-resolution artwork.
            </p>
          </div>
          <div className="inline-flex self-start sm:self-auto rounded-lg bg-stone-200/70 p-1">
            <button
              type="button"
              onClick={() => setShowCutouts(true)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                showCutouts
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Transparent Cutouts
            </button>
            <button
              type="button"
              onClick={() => setShowCutouts(false)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                !showCutouts
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Studio Originals
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DISTRICT_BLOCKS.map((block) => {
            const isSelected = block.id === selectedBlockId;
            const isBusy = downloadingId === block.id;

            return (
              <article
                key={block.id}
                className={`flex flex-col rounded-2xl border bg-white transition-all overflow-hidden ${
                  isSelected
                    ? 'border-emerald-600 ring-1 ring-emerald-600 shadow-sm'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <div
                  className="relative flex aspect-[4/3] items-center justify-center border-b border-stone-100 p-6"
                  style={
                    showCutouts
                      ? {
                          backgroundImage:
                            'linear-gradient(45deg, #f1f2f0 25%, transparent 25%), linear-gradient(-45deg, #f1f2f0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f1f2f0 75%), linear-gradient(-45deg, transparent 75%, #f1f2f0 75%)',
                          backgroundSize: '20px 20px',
                          backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
                          backgroundColor: '#fafaf9',
                        }
                      : { backgroundColor: '#ffffff' }
                  }
                >
                  <TransparentSprite
                    src={block.assetSrc}
                    alt={block.englishName}
                    transparent={showCutouts}
                    className="max-h-full max-w-full object-contain drop-shadow-sm"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span className="font-mono tabular-nums">{block.blockCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>{block.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{block.vietnameseName}</span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-stone-900">
                      {block.englishName}
                    </h3>
                    <p className="mt-1.5 text-xs text-stone-600 leading-relaxed">
                      {block.assetDescription}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2.5 pt-3 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={() => onInspectBlock(block.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50 transition-colors whitespace-nowrap"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      <span>Locate on Map</span>
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() =>
                        handleDownloadAsset(block.id, block.assetSrc, block.assetName)
                      }
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-60 transition-colors whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>
                        {isBusy
                          ? 'Preparing...'
                          : showCutouts
                          ? 'Save PNG'
                          : 'Save JPG'}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Modular Vector Scenery Props */}
      <section id="modular-props" className="scroll-mt-8">
        <div className="mb-6">
          <h2 className="font-display text-2xl font-bold text-stone-900 text-balance">
            Modular Scenery & Environment Props
          </h2>
          <p className="mt-1 text-sm text-stone-600 max-w-2xl">
            Repeatable trees, park furniture, fences, and cargo props styled with matching warm dark-umber outlines so you can populate any neighborhood block without visual seams.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {PROP_CATALOG.map((prop) => {
            const containerId = `prop-export-${prop.kind}`;
            return (
              <div
                key={prop.kind}
                className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4"
              >
                <div
                  id={containerId}
                  className="flex h-24 items-center justify-center rounded-xl bg-stone-50 border border-stone-100 mb-3"
                >
                  <ModularPropSvg kind={prop.kind} className="w-16 h-16" />
                </div>
                <div>
                  <div className="text-xs text-stone-500">{prop.category}</div>
                  <h3 className="mt-0.5 font-display text-sm font-bold text-stone-900">
                    {prop.label}
                  </h3>
                  <p className="mt-0.5 text-xs text-stone-500">
                    English term: <span className="text-stone-700 font-medium">{prop.englishTerm}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownloadPropSvg(prop.kind, containerId)}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Save SVG</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
