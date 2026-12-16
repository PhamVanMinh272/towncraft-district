import React, { useState } from 'react';
import {
  Volume2,
  CheckCircle2,
  XCircle,
  Download,
  RotateCcw,
  Trash2,
  BookOpen,
  Layers,
  ImageDown,
} from 'lucide-react';
import {
  DistrictBlock,
  PROP_CATALOG,
  PlacedProp,
  PropKind,
} from '../data/districtData';
import { TransparentSprite } from './TransparentSprite';
import { ModularPropSvg } from './ModularPropSvg';
import { downloadTransparentPng, triggerFileDownload } from '../utils/spriteTransparency';

export type InspectorTab = 'lesson' | 'builder' | 'export';

interface InspectorPanelProps {
  block: DistrictBlock;
  activeTab: InspectorTab;
  onChangeTab: (tab: InspectorTab) => void;
  blockProps: PlacedProp[];
  composeMode: boolean;
  onToggleComposeMode: (enabled: boolean) => void;
  activeBrush: PropKind;
  onSelectBrush: (kind: PropKind) => void;
  onResetBlockProps: (blockId: string) => void;
  onClearBlockProps: (blockId: string) => void;
}

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  block,
  activeTab,
  onChangeTab,
  blockProps,
  composeMode,
  onToggleComposeMode,
  activeBrush,
  onSelectBrush,
  onResetBlockProps,
  onClearBlockProps,
}) => {
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [speakingWord, setSpeakingWord] = useState<string | null>(null);
  const [cutoutPreview, setCutoutPreview] = useState(true);
  const [downloading, setDownloading] = useState(false);

  // Reset quiz selection when switching locations
  React.useEffect(() => {
    setSelectedQuizOption(null);
  }, [block.id]);

  const speakEnglish = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.94;
    utterance.onstart = () => setSpeakingWord(text);
    utterance.onend = () => setSpeakingWord(null);
    utterance.onerror = () => setSpeakingWord(null);
    window.speechSynthesis.speak(utterance);
  };

  const handleDownloadPng = async () => {
    setDownloading(true);
    try {
      await downloadTransparentPng(block.assetSrc, `${block.assetName}_transparent.png`);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <aside className="flex flex-col rounded-2xl border border-stone-200 bg-white shadow-sm overflow-hidden">
      {/* Location Header */}
      <div className="border-b border-stone-200 px-5 py-4">
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <span className="font-mono tabular-nums">{block.blockCode}</span>
          <span aria-hidden="true">·</span>
          <span>{block.category}</span>
          <span aria-hidden="true">·</span>
          <span>{block.vietnameseName}</span>
        </div>
        <h2 className="mt-1 font-display text-xl font-bold text-stone-900">
          {block.englishName}
        </h2>
      </div>

      {/* Segmented Control Tabs */}
      <div className="border-b border-stone-200 bg-stone-50 px-4 py-2.5">
        <div className="grid grid-cols-3 gap-1 rounded-lg bg-stone-200/70 p-1">
          <button
            type="button"
            onClick={() => onChangeTab('lesson')}
            className={`flex items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'lesson'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span>English</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeTab('builder')}
            className={`flex items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'builder'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Layers className="h-3.5 w-3.5 shrink-0" />
            <span>Props</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeTab('export')}
            className={`flex items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'export'
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <ImageDown className="h-3.5 w-3.5 shrink-0" />
            <span>Asset</span>
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 max-h-[680px]">
        {activeTab === 'lesson' && (
          <>
            {/* Dialogue Practice */}
            <section>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-sm font-semibold text-stone-900">
                  Real-World Dialogue
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    speakEnglish(block.dialogue.map((d) => d.line).join(' '))
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 hover:text-emerald-800 whitespace-nowrap"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Listen All</span>
                </button>
              </div>
              <div className="space-y-2.5 rounded-xl border border-stone-200 bg-stone-50/70 p-3.5">
                {block.dialogue.map((entry, idx) => (
                  <div key={idx} className="text-sm leading-relaxed">
                    <span className="font-semibold text-stone-900">
                      {entry.speaker}:{' '}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish(entry.line)}
                      className="text-left text-stone-700 hover:text-emerald-800 transition-colors"
                      title="Click to hear pronunciation"
                    >
                      {entry.line}
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Vocabulary List */}
            <section>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-sm font-semibold text-stone-900">
                  Location Vocabulary
                </h3>
                <span className="text-xs text-stone-500 tabular-nums">
                  {block.vocabulary.length} words
                </span>
              </div>
              <div className="divide-y divide-stone-100 rounded-xl border border-stone-200">
                {block.vocabulary.map((item) => {
                  const isSpeaking = speakingWord === item.word;
                  return (
                    <div key={item.word} className="p-3.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="text-sm font-bold text-stone-900">
                              {item.word}
                            </span>
                            <span className="font-mono text-xs text-stone-500">
                              {item.phonetic}
                            </span>
                            <span className="text-xs text-stone-400">
                              {item.partOfSpeech}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs font-medium text-emerald-800">
                            {item.meaningVi}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglish(item.word)}
                          aria-label={`Pronounce ${item.word}`}
                          className={`shrink-0 rounded-lg border p-2 transition-colors ${
                            isSpeaking
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                              : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                          }`}
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-1.5 text-xs text-stone-600 leading-relaxed">
                        “{item.example}”
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Quick Comprehension Check */}
            <section>
              <h3 className="text-sm font-semibold text-stone-900 mb-2">
                Quick Check
              </h3>
              <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
                <p className="text-sm font-medium text-stone-800 mb-3">
                  {block.quiz.prompt}
                </p>
                <div className="space-y-2">
                  {block.quiz.options.map((option, idx) => {
                    const isPicked = selectedQuizOption === idx;
                    const isCorrect = idx === block.quiz.correctIndex;
                    const showResult = selectedQuizOption !== null;

                    let stateStyle =
                      'border-stone-200 bg-white text-stone-800 hover:border-stone-300';
                    if (showResult && isCorrect) {
                      stateStyle =
                        'border-emerald-500 bg-emerald-50 text-emerald-900';
                    } else if (showResult && isPicked && !isCorrect) {
                      stateStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedQuizOption(idx)}
                        className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${stateStyle}`}
                      >
                        <span>{option}</span>
                        {showResult && isCorrect && (
                          <span className="inline-flex items-center gap-1 text-emerald-700">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Correct</span>
                          </span>
                        )}
                        {showResult && isPicked && !isCorrect && (
                          <span className="inline-flex items-center gap-1 text-rose-700">
                            <XCircle className="h-4 w-4" />
                            <span>Try again</span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {selectedQuizOption !== null && (
                  <p className="mt-3 text-xs text-stone-600 leading-relaxed">
                    {block.quiz.explanation}
                  </p>
                )}
              </div>
            </section>
          </>
        )}

        {activeTab === 'builder' && (
          <>
            {/* Mode Switch */}
            <div className="flex items-center justify-between rounded-xl border border-stone-200 bg-stone-50 p-3.5">
              <div>
                <p className="text-sm font-semibold text-stone-900">
                  Interactive Prop Placement
                </p>
                <p className="text-xs text-stone-500 mt-0.5">
                  {composeMode
                    ? 'Click anywhere inside a block to place, or click a prop to remove.'
                    : 'Turn on Compose Mode to customize trees, lamps, and benches.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleComposeMode(!composeMode)}
                className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  composeMode
                    ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                    : 'border border-stone-300 bg-white text-stone-800 hover:bg-stone-100'
                }`}
              >
                {composeMode ? 'Editing On' : 'Enable Edit'}
              </button>
            </div>

            {/* Prop Brush Palette */}
            <section>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-sm font-semibold text-stone-900">
                  Modular Scenery Props
                </h3>
                <span className="text-xs text-stone-500 tabular-nums">
                  {blockProps.length} placed here
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {PROP_CATALOG.map((item) => {
                  const isActive = activeBrush === item.kind;
                  return (
                    <button
                      key={item.kind}
                      type="button"
                      onClick={() => {
                        onSelectBrush(item.kind);
                        if (!composeMode) onToggleComposeMode(true);
                      }}
                      className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                        isActive && composeMode
                          ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600'
                          : 'border-stone-200 bg-white hover:border-stone-300'
                      }`}
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-stone-50 border border-stone-100">
                        <ModularPropSvg kind={item.kind} className="w-9 h-9" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-stone-900">
                          {item.label}
                        </p>
                        <p className="truncate text-[11px] text-stone-500">
                          {item.category}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Block Prop Actions */}
            <div className="flex items-center gap-2.5 pt-2 border-t border-stone-100">
              <button
                type="button"
                onClick={() => onResetBlockProps(block.id)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Block</span>
              </button>
              <button
                type="button"
                onClick={() => onClearBlockProps(block.id)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 whitespace-nowrap"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear Props</span>
              </button>
            </div>
          </>
        )}

        {activeTab === 'export' && (
          <>
            {/* Cutout vs Original Toggle */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-stone-600">
                Sprite Preview Mode
              </span>
              <div className="inline-flex rounded-lg bg-stone-100 p-1">
                <button
                  type="button"
                  onClick={() => setCutoutPreview(true)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                    cutoutPreview
                      ? 'bg-white text-stone-900 shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Transparent PNG
                </button>
                <button
                  type="button"
                  onClick={() => setCutoutPreview(false)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                    !cutoutPreview
                      ? 'bg-white text-stone-900 shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Original JPG
                </button>
              </div>
            </div>

            {/* Checkerboard Preview Box */}
            <div
              className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl border border-stone-200 p-6"
              style={
                cutoutPreview
                  ? {
                      backgroundImage:
                        'linear-gradient(45deg, #edeef0 25%, transparent 25%), linear-gradient(-45deg, #edeef0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #edeef0 75%), linear-gradient(-45deg, transparent 75%, #edeef0 75%)',
                      backgroundSize: '20px 20px',
                      backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
                      backgroundColor: '#ffffff',
                    }
                  : { backgroundColor: '#ffffff' }
              }
            >
              <TransparentSprite
                src={block.assetSrc}
                alt={block.englishName}
                transparent={cutoutPreview}
                className="max-h-full max-w-full object-contain drop-shadow-md"
              />
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              {block.assetDescription}
            </p>

            {/* Download Buttons */}
            <div className="space-y-2.5">
              <button
                type="button"
                disabled={downloading}
                onClick={handleDownloadPng}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                <Download className="h-4 w-4" />
                <span>
                  {downloading
                    ? 'Extracting Transparent PNG...'
                    : 'Download Transparent PNG'}
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  triggerFileDownload(block.assetSrc, `${block.assetName}.jpg`)
                }
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors whitespace-nowrap"
              >
                <Download className="h-4 w-4" />
                <span>Download Original JPG</span>
              </button>
            </div>
          </>
        )}
      </div>
    </aside>
  );
};
