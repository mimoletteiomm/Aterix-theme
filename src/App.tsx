import React, { useEffect, useMemo, useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { CodeExportPanel } from './components/CodeExportPanel';
import { NovelAIStudio } from './components/NovelAIStudio';
import { SillyTavernPreview } from './components/SillyTavernPreview';
import {
  CHAT_LAYOUTS,
  DEFAULT_AVATARS,
  DEFAULT_COMFORT,
  THEME_PRESETS,
} from './data/presets';
import {
  ChatLayoutId,
  ComfortSettings,
  ExtensionMeta,
  GeneratedAsset,
  ThemeId,
  ThemePalette,
} from './types/theme';
import { exportExtensionZip } from './utils/stExtensionGenerator';

type WorkspaceTab = 'studio' | 'novelai' | 'export';

const PREFS_KEY = 'astoria_studio_prefs_v1';

const DEFAULT_META: ExtensionMeta = {
  extensionName: 'Astoria Eye-Comfort Theme',
  author: 'Astoria Studio',
  version: '1.0.0',
  homePage: '',
  botName: 'Commandant Kael',
  personaName: 'Ren',
};

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('studio');
  const [activeTheme, setActiveTheme] = useState<ThemeId>('nebula');
  const [activeLayout, setActiveLayout] = useState<ChatLayoutId>('hud');
  const [comfort, setComfort] = useState<ComfortSettings>(DEFAULT_COMFORT);
  const [meta, setMeta] = useState<ExtensionMeta>(DEFAULT_META);
  const [customThemes, setCustomThemes] = useState<Record<ThemeId, ThemePalette>>(THEME_PRESETS);
  const [botAvatarUrl, setBotAvatarUrl] = useState<string>(DEFAULT_AVATARS.bot);
  const [userAvatarUrl, setUserAvatarUrl] = useState<string>(DEFAULT_AVATARS.user);
  const [generatedAssets, setGeneratedAssets] = useState<GeneratedAsset[]>([]);
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState<string | null>(null);

  // Restore saved studio preferences (excluding any NovelAI token)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.activeTheme && THEME_PRESETS[parsed.activeTheme as ThemeId]) {
        setActiveTheme(parsed.activeTheme);
      }
      if (parsed.activeLayout) setActiveLayout(parsed.activeLayout);
      if (parsed.comfort) setComfort({ ...DEFAULT_COMFORT, ...parsed.comfort });
      if (parsed.meta) setMeta({ ...DEFAULT_META, ...parsed.meta });
    } catch {
      // Ignore invalid local preferences
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({
          activeTheme,
          activeLayout,
          comfort,
          meta,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [activeTheme, activeLayout, comfort, meta]);

  const currentThemePalette = customThemes[activeTheme];

  const bundleInput = useMemo(
    () => ({
      meta,
      activeTheme,
      activeLayout,
      comfort,
      customThemes,
      botAvatarUrl,
      userAvatarUrl,
    }),
    [meta, activeTheme, activeLayout, comfort, customThemes, botAvatarUrl, userAvatarUrl]
  );

  const handleAssignBackground = (themeId: ThemeId, dataUrl: string) => {
    setCustomThemes((prev) => ({
      ...prev,
      [themeId]: {
        ...prev[themeId],
        defaultBackground: dataUrl,
      },
    }));
  };

  const handleResetDefaults = () => {
    setActiveTheme('nebula');
    setActiveLayout('hud');
    setComfort(DEFAULT_COMFORT);
    setMeta(DEFAULT_META);
    setCustomThemes(THEME_PRESETS);
    setBotAvatarUrl(DEFAULT_AVATARS.bot);
    setUserAvatarUrl(DEFAULT_AVATARS.user);
  };

  const handleDownloadZip = async () => {
    setIsExporting(true);
    setExportSuccess(null);
    try {
      const blob = await exportExtensionZip(bundleInput);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'SillyTavern-AstoriaTheme.zip';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setExportSuccess(
        'Extension téléchargée (SillyTavern-AstoriaTheme.zip). Extrais-la dans public/scripts/extensions/third-party/.'
      );
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0E13] text-[#DCE0EC] flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#0C0E13]/92 backdrop-blur-md border-b border-slate-400/10">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand title */}
          <button
            type="button"
            onClick={() => setActiveTab('studio')}
            className="text-lg font-display font-bold tracking-tight text-[#ECEFF7] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Astoria Studio
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav className="flex items-center gap-6 text-sm font-medium">
            {[
              { id: 'studio' as WorkspaceTab, label: 'Studio & Aperçu' },
              { id: 'novelai' as WorkspaceTab, label: 'Atelier NovelAI' },
              { id: 'export' as WorkspaceTab, label: 'Code & Export' },
            ].map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    active
                      ? 'text-[#E8ECF6] border-[#6E9BC4]'
                      : 'text-[#949DB5] border-transparent hover:text-[#DCE0EC]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={isExporting}
              className="px-4 py-2 rounded-xl bg-[#6E9BC4] hover:bg-[#7CA8C8] disabled:opacity-60 text-[#0B0D12] text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isExporting ? 'Export...' : 'Télécharger le ZIP'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-6 py-7 space-y-6">
        {/* Intro header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-400/10">
          <div className="space-y-1.5 max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-display font-semibold text-[#ECEFF7] text-balance">
              Extension multi-thèmes SillyTavern pour yeux sensibles
            </h1>
            <p className="text-sm text-[#949DB5] leading-relaxed">
              4 ambiances sombres anime &amp; science-fiction · 4 styles de bulles RP · Contrôles anti-éblouissement intégrés dans SillyTavern
            </p>
          </div>
          {exportSuccess && (
            <div className="px-3.5 py-2 rounded-xl bg-[#6BA696]/15 border border-[#6BA696]/35 text-xs text-[#BCE2D7]">
              {exportSuccess}
            </div>
          )}
        </div>

        {activeTab === 'studio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar Controls */}
            <aside className="lg:col-span-4 space-y-5">
              {/* 01. Ambiances */}
              <section className="p-5 rounded-2xl bg-[#12151E] border border-slate-400/12 space-y-3.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-[#E2E6F2]">
                    01. Ambiance du pack
                  </h2>
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="text-xs text-[#949DB5] hover:text-[#DCE0EC] inline-flex items-center gap-1 cursor-pointer"
                    title="Réinitialiser les réglages"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Réinitialiser
                  </button>
                </div>

                <div className="space-y-2">
                  {(Object.values(customThemes) as ThemePalette[]).map((t) => {
                    const selected = t.id === activeTheme;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveTheme(t.id)}
                        className={`w-full text-left p-3 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                          selected
                            ? 'bg-[#192030] border-[#6E9BC4]/55'
                            : 'bg-[#0E1118] border-slate-400/10 hover:border-slate-400/25'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#E6EAF5] truncate">
                            {t.name}
                          </div>
                          <div className="text-[11px] text-[#949DB5] truncate mt-0.5">
                            {t.subtitle}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <span
                            className="w-4 h-4 rounded-full border border-white/15"
                            style={{ backgroundColor: t.bgBase }}
                          />
                          <span
                            className="w-4 h-4 rounded-full border border-white/15"
                            style={{ backgroundColor: t.accent }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 02. Chat Layout */}
              <section className="p-5 rounded-2xl bg-[#12151E] border border-slate-400/12 space-y-3">
                <h2 className="text-sm font-semibold text-[#E2E6F2]">
                  02. Style des messages RP
                </h2>
                <div className="grid grid-cols-2 gap-2">
                  {CHAT_LAYOUTS.map((l) => {
                    const selected = l.id === activeLayout;
                    return (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => setActiveLayout(l.id)}
                        className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#192030] border-[#6E9BC4]/55 text-[#E6EAF5]'
                            : 'bg-[#0E1118] border-slate-400/10 text-[#949DB5] hover:text-[#DCE0EC]'
                        }`}
                      >
                        <div className="text-xs font-semibold truncate">{l.name.split(' ')[0]}</div>
                        <div className="text-[11px] opacity-80 truncate mt-0.5">
                          {l.name.match(/\(([^)]+)\)/)?.[1] || ''}
                        </div>
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-[#949DB5]">
                  {CHAT_LAYOUTS.find((l) => l.id === activeLayout)?.description}
                </p>
              </section>

              {/* 03. Eye Comfort Controls */}
              <section className="p-5 rounded-2xl bg-[#12151E] border border-slate-400/12 space-y-3.5">
                <h2 className="text-sm font-semibold text-[#E2E6F2]">
                  03. Confort des yeux sensibles
                </h2>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between text-[#949DB5] mb-1">
                      <span>Voile sur le fond (0% = fond pur)</span>
                      <span className="font-mono text-[#DCE0EC]">
                        {Math.round(comfort.bgDimOpacity * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={0.85}
                      step={0.02}
                      value={comfort.bgDimOpacity}
                      onChange={(e) =>
                        setComfort((c) => ({ ...c, bgDimOpacity: Number(e.target.value) }))
                      }
                      className="w-full accent-[#6E9BC4]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[#949DB5] mb-1">
                      <span>Opacité des box de chat (10% = ultra-transparent)</span>
                      <span className="font-mono text-[#DCE0EC]">
                        {Math.round(comfort.bubbleOpacity * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.1}
                      max={0.9}
                      step={0.02}
                      value={comfort.bubbleOpacity}
                      onChange={(e) =>
                        setComfort((c) => ({ ...c, bubbleOpacity: Number(e.target.value) }))
                      }
                      className="w-full accent-[#6E9BC4]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[#949DB5] mb-1">
                      <span>Filtre anti-lumière bleue</span>
                      <span className="font-mono text-[#DCE0EC]">{comfort.warmthFilter}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={30}
                      step={1}
                      value={comfort.warmthFilter}
                      onChange={(e) =>
                        setComfort((c) => ({ ...c, warmthFilter: Number(e.target.value) }))
                      }
                      className="w-full accent-[#6E9BC4]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[#949DB5] mb-1">
                      <span>Taille du texte de lecture</span>
                      <span className="font-mono text-[#DCE0EC]">{comfort.fontSize}px</span>
                    </div>
                    <input
                      type="range"
                      min={13.5}
                      max={19}
                      step={0.5}
                      value={comfort.fontSize}
                      onChange={(e) =>
                        setComfort((c) => ({ ...c, fontSize: Number(e.target.value) }))
                      }
                      className="w-full accent-[#6E9BC4]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[#949DB5] mb-1">
                      <span>Flou des panneaux (verre)</span>
                      <span className="font-mono text-[#DCE0EC]">{comfort.blurStrength}px</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={20}
                      step={1}
                      value={comfort.blurStrength}
                      onChange={(e) =>
                        setComfort((c) => ({ ...c, blurStrength: Number(e.target.value) }))
                      }
                      className="w-full accent-[#6E9BC4]"
                    />
                  </div>

                  <div className="pt-1 space-y-2">
                    <label className="flex items-center gap-2 text-[#B8C0D4] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={comfort.preserveUserBackground}
                        onChange={(e) =>
                          setComfort((c) => ({
                            ...c,
                            preserveUserBackground: e.target.checked,
                          }))
                        }
                        className="rounded accent-[#6E9BC4]"
                      />
                      <span>Conserver mes fonds SillyTavern par défaut</span>
                    </label>

                    <label className="flex items-center gap-2 text-[#B8C0D4] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={comfort.highReadabilityDialogue}
                        onChange={(e) =>
                          setComfort((c) => ({
                            ...c,
                            highReadabilityDialogue: e.target.checked,
                          }))
                        }
                        className="rounded accent-[#6E9BC4]"
                      />
                      <span>Contraste doux entre narration et dialogues</span>
                    </label>

                    <label className="flex items-center gap-2 text-[#B8C0D4] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={comfort.showOrbitalHud}
                        onChange={(e) =>
                          setComfort((c) => ({ ...c, showOrbitalHud: e.target.checked }))
                        }
                        className="rounded accent-[#6E9BC4]"
                      />
                      <span>Barre HUD Orbitale HTML en haut du chat</span>
                    </label>

                    <label className="flex items-center gap-2 text-[#B8C0D4] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={comfort.showCornerOrnaments}
                        onChange={(e) =>
                          setComfort((c) => ({ ...c, showCornerOrnaments: e.target.checked }))
                        }
                        className="rounded accent-[#6E9BC4]"
                      />
                      <span>Ornements d&apos;angles CSS (cadres sci-fi)</span>
                    </label>

                    <label className="flex items-center gap-2 text-[#B8C0D4] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={comfort.showAvatarsRounded}
                        onChange={(e) =>
                          setComfort((c) => ({ ...c, showAvatarsRounded: e.target.checked }))
                        }
                        className="rounded accent-[#6E9BC4]"
                      />
                      <span>Avatars carrés arrondis (au lieu de ronds)</span>
                    </label>
                  </div>
                </div>
              </section>

              {/* 04. Personnalisation RP */}
              <section className="p-5 rounded-2xl bg-[#12151E] border border-slate-400/12 space-y-3">
                <h2 className="text-sm font-semibold text-[#E2E6F2]">
                  04. Personnages &amp; Extension
                </h2>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div>
                    <label className="block text-[#949DB5] mb-1">Nom du Bot</label>
                    <input
                      type="text"
                      value={meta.botName}
                      onChange={(e) => setMeta((m) => ({ ...m, botName: e.target.value }))}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#0B0D13] border border-slate-400/15 text-[#DCE0EC]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#949DB5] mb-1">Ton Persona (M)</label>
                    <input
                      type="text"
                      value={meta.personaName}
                      onChange={(e) => setMeta((m) => ({ ...m, personaName: e.target.value }))}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#0B0D13] border border-slate-400/15 text-[#DCE0EC]"
                    />
                  </div>
                </div>
                <div className="text-xs">
                  <label className="block text-[#949DB5] mb-1">Nom de l&apos;extension</label>
                  <input
                    type="text"
                    value={meta.extensionName}
                    onChange={(e) => setMeta((m) => ({ ...m, extensionName: e.target.value }))}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#0B0D13] border border-slate-400/15 text-[#DCE0EC]"
                  />
                </div>
                <div className="text-xs">
                  <label className="block text-[#949DB5] mb-1">URL de ton dépôt GitHub</label>
                  <input
                    type="url"
                    value={meta.homePage}
                    onChange={(e) => setMeta((m) => ({ ...m, homePage: e.target.value }))}
                    placeholder="https://github.com/ton-pseudo/SillyTavern-AstoriaTheme"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#0B0D13] border border-slate-400/15 text-[#DCE0EC] font-mono text-[11px]"
                  />
                </div>
              </section>
            </aside>

            {/* Right Live SillyTavern Simulator */}
            <section className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                <div className="text-xs text-[#949DB5]">
                  Aperçu interactif SillyTavern ·{' '}
                  <span className="text-[#E2E6F2] font-medium">{currentThemePalette.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <label className="text-xs text-[#DCE0EC] hover:text-[#6E9BC4] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Tester un de mes backgrounds</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          const dataUrl = String(reader.result || '');
                          if (dataUrl.startsWith('data:image/')) {
                            handleAssignBackground(activeTheme, dataUrl);
                          }
                        };
                        reader.readAsDataURL(file);
                        e.target.value = '';
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setActiveTab('novelai')}
                    className="text-xs text-[#6E9BC4] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Atelier NovelAI →
                  </button>
                </div>
              </div>

              <SillyTavernPreview
                theme={currentThemePalette}
                layout={activeLayout}
                comfort={comfort}
                meta={meta}
                botAvatarUrl={botAvatarUrl}
                userAvatarUrl={userAvatarUrl}
                onSelectTheme={setActiveTheme}
                onSelectLayout={setActiveLayout}
                onChangeBubbleOpacity={(opacity) =>
                  setComfort((c) => ({ ...c, bubbleOpacity: opacity }))
                }
              />
            </section>
          </div>
        )}

        {activeTab === 'novelai' && (
          <NovelAIStudio
            activeThemeId={activeTheme}
            generatedAssets={generatedAssets}
            onAddAsset={(asset) => setGeneratedAssets((prev) => [asset, ...prev])}
            onAssignBackground={handleAssignBackground}
            onAssignBotAvatar={setBotAvatarUrl}
            onAssignUserAvatar={setUserAvatarUrl}
          />
        )}

        {activeTab === 'export' && (
          <CodeExportPanel
            bundleInput={bundleInput}
            onDownloadZip={handleDownloadZip}
            isExporting={isExporting}
          />
        )}
      </main>
    </div>
  );
}
