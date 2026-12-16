import React, { useRef } from 'react';
import {
  DISTRICT_BLOCKS,
  DistrictBlock,
  PlacedProp,
  PropKind,
  TerrainStyle,
} from '../data/districtData';
import { TransparentSprite } from './TransparentSprite';
import { LearnerAvatarSvg, ModularPropSvg } from './ModularPropSvg';

export type LightingMode = 'morning' | 'golden' | 'twilight';
export type MapDisplayMode = 'composed' | 'original';

interface VirtualWorldMapProps {
  selectedBlockId: string;
  onSelectBlock: (blockId: string) => void;
  propsByBlock: Record<string, PlacedProp[]>;
  composeMode: boolean;
  activeBrush: PropKind;
  onPlaceProp: (blockId: string, x: number, y: number) => void;
  onRemoveProp: (blockId: string, propId: string) => void;
  lighting: LightingMode;
  displayMode: MapDisplayMode;
  showLabels: boolean;
  walkerBlockId: string;
}

function getTerrainStyle(terrain: TerrainStyle): React.CSSProperties {
  switch (terrain) {
    case 'civic-plaza':
      return {
        backgroundColor: '#E8E4D8',
        backgroundImage:
          'linear-gradient(rgba(120,113,98,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(120,113,98,0.12) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      };
    case 'tech-courtyard':
      return {
        backgroundColor: '#DFE6E9',
        backgroundImage:
          'linear-gradient(rgba(71,85,105,0.11) 1px, transparent 1px), linear-gradient(90deg, rgba(71,85,105,0.11) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      };
    case 'meadow-park':
      return {
        backgroundColor: '#84B465',
        backgroundImage:
          'radial-gradient(circle at 22% 28%, rgba(163, 214, 114, 0.55) 0%, transparent 45%), radial-gradient(circle at 78% 72%, rgba(92, 146, 62, 0.45) 0%, transparent 50%)',
      };
    case 'brick-promenade':
      return {
        backgroundColor: '#E5DDD0',
        backgroundImage:
          'linear-gradient(rgba(146,112,86,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(146,112,86,0.13) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      };
    case 'cargo-yard':
      return {
        backgroundColor: '#CBC7BC',
        backgroundImage:
          'radial-gradient(rgba(90, 86, 78, 0.12) 1px, transparent 1px)',
        backgroundSize: '14px 14px',
      };
    case 'garden-soil':
      return {
        backgroundColor: '#8BB96B',
        backgroundImage:
          'radial-gradient(circle at 30% 25%, rgba(173, 218, 120, 0.45) 0%, transparent 48%), radial-gradient(circle at 75% 75%, rgba(95, 148, 66, 0.4) 0%, transparent 45%)',
      };
  }
}

function getPropSizeClass(kind: PropKind): string {
  switch (kind) {
    case 'oak-tree':
      return 'w-12 h-14 sm:w-14 sm:h-16';
    case 'pine-tree':
      return 'w-11 h-14 sm:w-13 sm:h-16';
    case 'street-lamp':
      return 'w-8 h-14 sm:w-9 sm:h-16';
    case 'wooden-fence':
      return 'w-20 h-9 sm:w-24 sm:h-10';
    case 'park-bench':
      return 'w-11 h-8 sm:w-13 sm:h-9';
    case 'cargo-crates':
      return 'w-11 h-10 sm:w-13 sm:h-11';
    case 'potted-shrub':
      return 'w-7 h-9 sm:w-8 sm:h-11';
    case 'flowering-bush':
    default:
      return 'w-10 h-8 sm:w-11 sm:h-9';
  }
}

export const VirtualWorldMap: React.FC<VirtualWorldMapProps> = ({
  selectedBlockId,
  onSelectBlock,
  propsByBlock,
  composeMode,
  activeBrush,
  onPlaceProp,
  onRemoveProp,
  lighting,
  displayMode,
  showLabels,
  walkerBlockId,
}) => {
  const blockRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const activeWalkerBlock =
    DISTRICT_BLOCKS.find((b) => b.id === walkerBlockId) || DISTRICT_BLOCKS[0];

  const handleBlockClick = (
    e: React.MouseEvent<HTMLDivElement>,
    block: DistrictBlock
  ) => {
    onSelectBlock(block.id);
    if (!composeMode) return;
    const el = blockRefs.current[block.id];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(7, Math.min(93, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(12, Math.min(92, ((e.clientY - rect.top) / rect.height) * 100));
    onPlaceProp(block.id, Math.round(x), Math.round(y));
  };

  if (displayMode === 'original') {
    return (
      <div className="relative w-full overflow-hidden rounded-2xl border border-stone-300 bg-[#4E5766] p-3 sm:p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between text-xs text-stone-200">
          <span>Original Wireframe Reference · Flat 2D Concept</span>
          <span className="font-mono tabular-nums text-stone-300">6 Blocks · Baseline</span>
        </div>
        <div className="overflow-hidden rounded-xl border border-white/15 bg-stone-900/20">
          <img
            src="/assets/aistudio/image_f2525159.png"
            alt="Original 2D flat town map reference before graphic upgrade"
            referrerPolicy="no-referrer"
            className="w-full h-auto block object-contain"
          />
        </div>
      </div>
    );
  }

  const isLanternLit = lighting === 'golden' || lighting === 'twilight';

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-stone-300 bg-[#4A5362] p-4 sm:p-6 shadow-sm select-none"
      style={{
        backgroundImage:
          'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 0)',
        backgroundSize: '16px 16px',
      }}
    >
      {/* Top Road Markings */}
      <div className="mb-3 sm:mb-4 grid grid-cols-3 gap-5 sm:gap-7 px-2">
        {[0, 1, 2].map((col) => (
          <div key={col} className="flex items-center gap-3">
            {/* Crosswalk */}
            <div className="flex gap-1 shrink-0 opacity-85" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((stripe) => (
                <div key={stripe} className="h-5 w-1.5 rounded-[1px] bg-stone-100/80" />
              ))}
            </div>
            {/* Dashed road line */}
            <div className="h-0.5 flex-1 border-t-2 border-dashed border-stone-200/60" />
          </div>
        ))}
      </div>

      {/* Main 2x3 City Block Grid with Vertical Street Dividers */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-8">
        {DISTRICT_BLOCKS.map((block) => {
          const isSelected = block.id === selectedBlockId;
          const blockProps = propsByBlock[block.id] ?? block.defaultProps;
          const backProps = blockProps.filter((p) => p.y < 52);
          const frontProps = blockProps.filter((p) => p.y >= 52);

          return (
            <div key={block.id} className="relative flex flex-col">
              {/* Road crosswalk indicator along left edge on desktop */}
              <div
                className="hidden xl:flex flex-col gap-1 absolute -left-4 top-2 opacity-75 pointer-events-none"
                aria-hidden="true"
              >
                {[0, 1, 2, 3].map((s) => (
                  <div key={s} className="w-2.5 h-1 rounded-[1px] bg-stone-100/80" />
                ))}
              </div>

              {/* Stone Curb Frame */}
              <div
                ref={(el) => {
                  blockRefs.current[block.id] = el;
                }}
                role="button"
                tabIndex={0}
                aria-label={`${block.englishName} (${block.vietnameseName})`}
                onClick={(e) => handleBlockClick(e, block)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectBlock(block.id);
                  }
                }}
                className={`group relative aspect-[4/3] w-full rounded-2xl p-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  isSelected
                    ? 'bg-[#D7D2C5] ring-2 ring-emerald-500 shadow-lg'
                    : 'bg-[#CFCAC0] hover:bg-[#DBD6C9] shadow-md'
                } ${composeMode ? 'cursor-crosshair' : 'cursor-pointer'}`}
              >
                {/* Inner Terrain Ground */}
                <div
                  className="relative h-full w-full overflow-hidden rounded-xl border border-stone-900/15 shadow-inner"
                  style={getTerrainStyle(block.terrain)}
                >
                  {/* Winding Sandy Footpath for Park & Garden */}
                  {(block.terrain === 'meadow-park' || block.terrain === 'garden-soil') && (
                    <svg
                      viewBox="0 0 200 150"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full opacity-85"
                      aria-hidden="true"
                    >
                      <path
                        d="M 104 0 C 122 45, 76 96, 102 150"
                        fill="none"
                        stroke="#D4C29A"
                        strokeWidth="22"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 104 0 C 122 45, 76 96, 102 150"
                        fill="none"
                        stroke="#DFCFA9"
                        strokeWidth="14"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}

                  {/* Subtle Courtyard Border Path for Buildings */}
                  {block.terrain !== 'meadow-park' && block.terrain !== 'garden-soil' && (
                    <div
                      className="pointer-events-none absolute inset-2 rounded-lg border border-stone-900/10"
                      aria-hidden="true"
                    />
                  )}

                  {/* Back Layer Props (behind hero building) */}
                  {backProps.map((prop) => (
                    <div
                      key={prop.id}
                      style={{
                        left: `${prop.x}%`,
                        top: `${prop.y}%`,
                        transform: `translate(-50%, -85%) scale(${prop.scale ?? 1})`,
                      }}
                      onClick={(e) => {
                        if (composeMode) {
                          e.stopPropagation();
                          onRemoveProp(block.id, prop.id);
                        }
                      }}
                      title={
                        composeMode
                          ? 'Click to remove prop'
                          : prop.kind.replace('-', ' ')
                      }
                      className={`absolute z-10 transition-transform duration-150 ${
                        composeMode ? 'hover:scale-110 hover:opacity-75 cursor-pointer' : 'pointer-events-none'
                      }`}
                    >
                      <ModularPropSvg
                        kind={prop.kind}
                        isLit={isLanternLit}
                        className={getPropSizeClass(prop.kind)}
                      />
                    </div>
                  ))}

                  {/* Generated 2.5D Hero Building / Scenery Asset */}
                  <div
                    className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-4 sm:p-5"
                    style={{
                      transform: `translateY(${block.heroOffsetY}%) scale(${block.heroScale})`,
                    }}
                  >
                    <TransparentSprite
                      src={block.assetSrc}
                      alt={block.englishName}
                      transparent={true}
                      className="max-h-[82%] max-w-[82%] object-contain drop-shadow-[0_10px_12px_rgba(24,32,26,0.3)] transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Front Layer Props (in front of hero building) */}
                  {frontProps.map((prop) => (
                    <div
                      key={prop.id}
                      style={{
                        left: `${prop.x}%`,
                        top: `${prop.y}%`,
                        transform: `translate(-50%, -85%) scale(${prop.scale ?? 1})`,
                      }}
                      onClick={(e) => {
                        if (composeMode) {
                          e.stopPropagation();
                          onRemoveProp(block.id, prop.id);
                        }
                      }}
                      title={
                        composeMode
                          ? 'Click to remove prop'
                          : prop.kind.replace('-', ' ')
                      }
                      className={`absolute z-30 transition-transform duration-150 ${
                        composeMode ? 'hover:scale-110 hover:opacity-75 cursor-pointer' : 'pointer-events-none'
                      }`}
                    >
                      <ModularPropSvg
                        kind={prop.kind}
                        isLit={isLanternLit}
                        className={getPropSizeClass(prop.kind)}
                      />
                    </div>
                  ))}

                  {/* Block Title Placard */}
                  {showLabels && (
                    <div className="pointer-events-none absolute top-2 left-1/2 z-40 -translate-x-1/2">
                      <div
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-tight whitespace-nowrap shadow-sm border transition-colors ${
                          isSelected
                            ? 'bg-emerald-900 text-white border-emerald-700'
                            : 'bg-white/95 text-stone-800 border-stone-200'
                        }`}
                      >
                        {block.englishName}
                      </div>
                    </div>
                  )}

                  {/* Compose Mode Subtle Hint Overlay */}
                  {composeMode && isSelected && (
                    <div className="pointer-events-none absolute bottom-2 right-2 z-40 rounded bg-stone-900/80 px-2 py-0.5 text-[10px] font-medium text-white">
                      Click ground to place {activeBrush.replace('-', ' ')}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Animated Walking Learner Avatar on Desktop Grid */}
        <div
          className="pointer-events-none hidden xl:block absolute z-50 transition-all duration-700 ease-out"
          style={{
            left: `${activeWalkerBlock.walkerTarget.x}%`,
            top: `${activeWalkerBlock.walkerTarget.y}%`,
            transform: 'translate(-50%, -70%)',
          }}
        >
          <div className="relative flex flex-col items-center">
            <div className="mb-1 rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-stone-800 shadow-md border border-stone-200 whitespace-nowrap">
              {activeWalkerBlock.englishName}
            </div>
            <div className="animate-bob">
              <LearnerAvatarSvg className="w-10 h-13 drop-shadow-md" />
            </div>
          </div>
        </div>
      </div>

      {/* Atmospheric Lighting Tint */}
      {lighting === 'golden' && (
        <div
          className="pointer-events-none absolute inset-0 z-40 bg-gradient-to-tr from-amber-500/12 via-orange-300/8 to-yellow-200/10 mix-blend-multiply"
          aria-hidden="true"
        />
      )}
      {lighting === 'twilight' && (
        <div
          className="pointer-events-none absolute inset-0 z-40 bg-slate-900/28 mix-blend-multiply"
          aria-hidden="true"
        />
      )}
    </div>
  );
};
