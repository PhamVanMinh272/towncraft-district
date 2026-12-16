import React, { useState } from 'react';
import { Download, Eye, EyeOff, Layers, Sun, Sunset, Moon } from 'lucide-react';
import {
  DISTRICT_BLOCKS,
  PlacedProp,
  PropKind,
} from './data/districtData';
import {
  LightingMode,
  MapDisplayMode,
  VirtualWorldMap,
} from './components/VirtualWorldMap';
import { InspectorPanel, InspectorTab } from './components/InspectorPanel';
import { AssetLibrarySection } from './components/AssetLibrarySection';
import { downloadTransparentPng } from './utils/spriteTransparency';

function buildInitialPropsState(): Record<string, PlacedProp[]> {
  const map: Record<string, PlacedProp[]> = {};
  for (const block of DISTRICT_BLOCKS) {
    map[block.id] = [...block.defaultProps];
  }
  return map;
}

export default function App() {
  const [selectedBlockId, setSelectedBlockId] = useState<string>('artisan-bakery');
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('lesson');
  const [propsByBlock, setPropsByBlock] = useState<Record<string, PlacedProp[]>>(
    buildInitialPropsState
  );
  const [composeMode, setComposeMode] = useState<boolean>(false);
  const [activeBrush, setActiveBrush] = useState<PropKind>('oak-tree');
  const [lighting, setLighting] = useState<LightingMode>('morning');
  const [displayMode, setDisplayMode] = useState<MapDisplayMode>('composed');
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [exportProgress, setExportProgress] = useState<string | null>(null);

  const selectedBlock =
    DISTRICT_BLOCKS.find((b) => b.id === selectedBlockId) || DISTRICT_BLOCKS[0];

  const handlePlaceProp = (blockId: string, x: number, y: number) => {
    const newProp: PlacedProp = {
      id: `${blockId}-${activeBrush}-${Date.now()}`,
      kind: activeBrush,
      x,
      y,
      scale: 0.95,
    };
    setPropsByBlock((prev) => ({
      ...prev,
      [blockId]: [...(prev[blockId] ?? []), newProp],
    }));
  };

  const handleRemoveProp = (blockId: string, propId: string) => {
    setPropsByBlock((prev) => ({
      ...prev,
      [blockId]: (prev[blockId] ?? []).filter((p) => p.id !== propId),
    }));
  };

  const handleResetBlockProps = (blockId: string) => {
    const block = DISTRICT_BLOCKS.find((b) => b.id === blockId);
    if (!block) return;
    setPropsByBlock((prev) => ({
      ...prev,
      [blockId]: [...block.defaultProps],
    }));
  };

  const handleClearBlockProps = (blockId: string) => {
    setPropsByBlock((prev) => ({
      ...prev,
      [blockId]: [],
    }));
  };

  const handleExportAllPngs = async () => {
    if (exportProgress) return;
    for (let i = 0; i < DISTRICT_BLOCKS.length; i++) {
      const block = DISTRICT_BLOCKS[i];
      setExportProgress(`Exporting ${i + 1} / ${DISTRICT_BLOCKS.length}`);
      await downloadTransparentPng(block.assetSrc, `${block.assetName}_transparent.png`);
      await new Promise((r) => setTimeout(r, 220));
    }
    setExportProgress(null);
  };

  const scrollToSection = (id: string, switchMode?: MapDisplayMode) => {
    if (switchMode) {
      setDisplayMode(switchMode);
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLocateFromLibrary = (blockId: string) => {
    setSelectedBlockId(blockId);
    setDisplayMode('composed');
    setInspectorTab('export');
    scrollToSection('world-map');
  };

  return (
    <div className="min-h-screen bg-[#F6F7F4] text-stone-900">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-3.5">
          <a
            href="#world-map"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('world-map', 'composed');
            }}
            className="font-display text-lg font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
          >
            Towncraft Studio
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
            <a
              href="#world-map"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('world-map', 'composed');
              }}
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              World Map
            </a>
            <a
              href="#asset-kit"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('asset-kit');
              }}
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Asset Kit
            </a>
            <a
              href="#modular-props"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('modular-props');
              }}
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Modular Props
            </a>
            <a
              href="#world-map"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(
                  'world-map',
                  displayMode === 'composed' ? 'original' : 'composed'
                );
              }}
              className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Before & After
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleExportAllPngs}
              disabled={Boolean(exportProgress)}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-70 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{exportProgress ?? 'Export All PNGs'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-8 space-y-14">
        {/* Interactive Map Stage + Inspector Deck */}
        <section id="world-map" className="scroll-mt-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900 text-balance">
                District One: Artisan & Civic Quarter
              </h1>
              <p className="mt-1 text-sm text-stone-600 max-w-2xl">
                Click any neighborhood block to walk your character there, practice English vocabulary and dialogue, or switch to Props mode to customize trees, benches, and lanterns.
              </p>
            </div>

            {/* Workspace Stage Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Before / After Mode Switch */}
              <div className="inline-flex rounded-lg bg-stone-200/75 p-1">
                <button
                  type="button"
                  onClick={() => setDisplayMode('composed')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    displayMode === 'composed'
                      ? 'bg-white text-stone-900 shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Composed World
                </button>
                <button
                  type="button"
                  onClick={() => setDisplayMode('original')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    displayMode === 'original'
                      ? 'bg-white text-stone-900 shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Original Reference
                </button>
              </div>

              {/* Atmosphere Lighting Switch */}
              {displayMode === 'composed' && (
                <div className="inline-flex rounded-lg bg-stone-200/75 p-1">
                  <button
                    type="button"
                    onClick={() => setLighting('morning')}
                    title="Morning Sun"
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      lighting === 'morning'
                        ? 'bg-white text-stone-900 shadow-sm'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    <span>Morning</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLighting('golden')}
                    title="Golden Hour"
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      lighting === 'golden'
                        ? 'bg-white text-stone-900 shadow-sm'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <Sunset className="h-3.5 w-3.5" />
                    <span>Golden</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLighting('twilight')}
                    title="Twilight Lanterns"
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      lighting === 'twilight'
                        ? 'bg-white text-stone-900 shadow-sm'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    <span>Evening</span>
                  </button>
                </div>
              )}

              {/* Toggle Labels & Quick Prop Mode */}
              {displayMode === 'composed' && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowLabels((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors whitespace-nowrap"
                  >
                    {showLabels ? (
                      <Eye className="h-3.5 w-3.5" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5" />
                    )}
                    <span>{showLabels ? 'Labels On' : 'Labels Off'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !composeMode;
                      setComposeMode(next);
                      if (next) setInspectorTab('builder');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      composeMode
                        ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                        : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>{composeMode ? 'Compose Mode On' : 'Compose Props'}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* 2-Zone Interactive Sandbox Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8">
              <VirtualWorldMap
                selectedBlockId={selectedBlockId}
                onSelectBlock={setSelectedBlockId}
                propsByBlock={propsByBlock}
                composeMode={composeMode}
                activeBrush={activeBrush}
                onPlaceProp={handlePlaceProp}
                onRemoveProp={handleRemoveProp}
                lighting={lighting}
                displayMode={displayMode}
                showLabels={showLabels}
                walkerBlockId={selectedBlockId}
              />
            </div>

            <div className="lg:col-span-4">
              <InspectorPanel
                block={selectedBlock}
                activeTab={inspectorTab}
                onChangeTab={setInspectorTab}
                blockProps={propsByBlock[selectedBlock.id] ?? selectedBlock.defaultProps}
                composeMode={composeMode}
                onToggleComposeMode={setComposeMode}
                activeBrush={activeBrush}
                onSelectBrush={setActiveBrush}
                onResetBlockProps={handleResetBlockProps}
                onClearBlockProps={handleClearBlockProps}
              />
            </div>
          </div>
        </section>

        {/* Modular Asset Kit & PNG/SVG Export Library */}
        <AssetLibrarySection
          selectedBlockId={selectedBlockId}
          onInspectBlock={handleLocateFromLibrary}
        />
      </main>

      <footer className="border-t border-stone-200 bg-white mt-16">
        <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-4 px-6 py-5 text-xs text-stone-500">
          <span>Towncraft Studio · Virtual World English Map</span>
          <span>6 Generated 2.5D Location Sprites · 8 Modular Scenery Props</span>
        </div>
      </footer>
    </div>
  );
}
