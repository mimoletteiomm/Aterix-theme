import React, { useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Copy,
  Edit3,
  Puzzle,
  RefreshCw,
  Send,
  Sliders,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  ChatLayoutId,
  ComfortSettings,
  ExtensionMeta,
  ThemeId,
  ThemePalette,
} from '../types/theme';

interface SillyTavernPreviewProps {
  theme: ThemePalette;
  layout: ChatLayoutId;
  comfort: ComfortSettings;
  meta: ExtensionMeta;
  botAvatarUrl: string;
  userAvatarUrl: string;
  onSelectTheme?: (id: ThemeId) => void;
  onSelectLayout?: (id: ChatLayoutId) => void;
  onChangeBubbleOpacity?: (opacity: number) => void;
}

type DrawerTab = 'none' | 'api' | 'lorebook' | 'extensions' | 'characters';

interface PreviewMessage {
  id: string;
  isUser: boolean;
  author: string;
  timestamp: string;
  swipes: Array<{
    narrationBefore?: string;
    commTag?: string;
    dialogue: string;
  }>;
  activeSwipe: number;
}

export const SillyTavernPreview: React.FC<SillyTavernPreviewProps> = ({
  theme,
  layout,
  comfort,
  meta,
  botAvatarUrl,
  userAvatarUrl,
  onSelectTheme,
  onSelectLayout,
  onChangeBubbleOpacity,
}) => {
  const [openDrawer, setOpenDrawer] = useState<DrawerTab>('none');
  const [showModal, setShowModal] = useState(false);
  const [draft, setDraft] = useState('');
  const [botImgError, setBotImgError] = useState(false);
  const [userImgError, setUserImgError] = useState(false);
  const [bgError, setBgError] = useState(false);

  const [messages, setMessages] = useState<PreviewMessage[]>([
    {
      id: 'm1',
      isUser: false,
      author: meta.botName,
      timestamp: '23:41',
      activeSwipe: 0,
      swipes: [
        {
          narrationBefore:
            "Les lumières de la passerelle passèrent en mode veille nocturne, ne laissant que le halo tamisé des consoles orbitales éclairer ses pommettes. Kael retira lentement ses gants tactiques et s'appuya contre la rambarde, le regard posé sur toi.",
          commTag: '[Canal privé · Secteur 4 — Cryptage actif]',
          dialogue:
            "« Tu es encore debout à cette heure-ci, Ren ? Les capteurs peuvent attendre demain matin. Viens t'asseoir avant que je ne confisque ta tablette. »",
        },
        {
          narrationBefore:
            "Un soupir bas lui échappa tandis que la pluie artificielle ruisselait le long de la verrière blindée. Il s'approcha sans bruit et posa une tasse de thé fumant près de tes mains.",
          commTag: '[Télémétrie cœur : +12 bpm]',
          dialogue:
            "« Si tu continues à fixer les écrans toute la nuit, c'est moi qui vais devoir te porter jusqu'à tes quartiers. »",
        },
        {
          narrationBefore:
            "Kael croisa les bras, une lueur amusée adoucissant son expression habituellement sévère.",
          dialogue:
            "« Dis-moi au moins que tu as trouvé quelque chose dans les journaux du réacteur, ou tu cherchais juste une excuse pour m'attendre ? »",
        },
      ],
    },
    {
      id: 'm2',
      isUser: true,
      author: meta.personaName,
      timestamp: '23:43',
      activeSwipe: 0,
      swipes: [
        {
          narrationBefore:
            "Je refermai l'écran holographique d'un geste paresseux et me tournai vers lui, un léger sourire au coin des lèvres malgré la fatigue.",
          dialogue:
            "« Et si c'était un peu des deux, Commandant ? Le flux du noyau est stable, mais j'avoue que le silence de la station est moins pesant quand tu rentres de quart. »",
        },
      ],
    },
  ]);

  const handleSwipe = (msgId: string, delta: number) => {
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== msgId) return m;
        const next = (m.activeSwipe + delta + m.swipes.length) % m.swipes.length;
        return { ...m, activeSwipe: next };
      })
    );
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;

    const newUserMsg: PreviewMessage = {
      id: `u-${Date.now()}`,
      isUser: true,
      author: meta.personaName,
      timestamp: 'Maintenant',
      activeSwipe: 0,
      swipes: [{ dialogue: trimmed }],
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setDraft('');
  };

  const toggleDrawer = (tab: DrawerTab) => {
    setOpenDrawer((cur) => (cur === tab ? 'none' : tab));
  };

  const avatarRadius = comfort.showAvatarsRounded ? '10px' : '9999px';
  const panelAlpha = Math.min(0.92, comfort.bubbleOpacity + 0.24);
  const panelBg = `rgba(${theme.bgRgb}, ${panelAlpha.toFixed(2)})`;

  return (
    <div
      className="relative w-full h-[700px] rounded-2xl overflow-hidden border flex flex-col select-none"
      style={{
        backgroundColor: theme.bgBase,
        borderColor: theme.borderSubtle,
        color: theme.textPrimary,
      }}
    >
      {/* Background image + optional subtle dimmer */}
      {!bgError && (
        <img
          key={theme.defaultBackground}
          src={theme.defaultBackground}
          alt={`Fond ${theme.name}`}
          referrerPolicy="no-referrer"
          onError={() => setBgError(true)}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{
            filter: `sepia(${comfort.warmthFilter}%)`,
          }}
        />
      )}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundColor: `rgba(8, 10, 15, ${comfort.bgDimOpacity})`,
        }}
      />

      {/* SillyTavern #top-bar */}
      <div
        className="relative z-20 flex items-center justify-between px-4 border-b shrink-0"
        style={{
          height: comfort.compactTopBar ? '44px' : '50px',
          backgroundColor: panelBg,
          backdropFilter: `blur(${comfort.blurStrength}px)`,
          borderColor: theme.borderSubtle,
        }}
      >
        <div className="flex items-center gap-1.5">
          {[
            { id: 'api' as DrawerTab, icon: Sliders, label: 'Paramètres IA' },
            { id: 'lorebook' as DrawerTab, icon: BookOpen, label: 'Lorebook' },
            { id: 'extensions' as DrawerTab, icon: Puzzle, label: 'Extensions' },
            { id: 'characters' as DrawerTab, icon: Users, label: 'Personnages' },
          ].map((item) => {
            const Icon = item.icon;
            const active = openDrawer === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleDrawer(item.id)}
                title={item.label}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border"
                style={{
                  color: active ? theme.accent : theme.textSecondary,
                  backgroundColor: active ? theme.accentSoft : 'transparent',
                  borderColor: active ? theme.borderSubtle : 'transparent',
                }}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          style={{
            backgroundColor: `rgba(${theme.bgRgb}, 0.65)`,
            borderColor: theme.borderSubtle,
            color: theme.textPrimary,
          }}
        >
          Tester Modale
        </button>
      </div>

      {/* #astoria-orbital-hud (injected HTML HUD inside #sheld) */}
      {comfort.showOrbitalHud && (
        <div
          className="relative z-20 mx-3.5 mt-2.5 px-3.5 py-2 rounded-xl border flex flex-wrap items-center justify-between gap-2.5 text-xs shrink-0"
          style={{
            backgroundColor: panelBg,
            backdropFilter: `blur(${comfort.blurStrength}px)`,
            borderColor: theme.borderSubtle,
          }}
        >
          <div className="flex items-center gap-1.5 font-semibold">
            <span style={{ color: theme.botAccent }}>{meta.botName}</span>
            <span style={{ color: theme.textSecondary }}>×</span>
            <span style={{ color: theme.userAccent }}>{meta.personaName}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'nebula' as ThemeId, color: '#6E9BC4', label: 'Nébuleuse' },
                  { id: 'amber' as ThemeId, color: '#C78E65', label: 'Ambre' },
                  { id: 'crimson' as ThemeId, color: '#C27E93', label: 'Écarlate' },
                  { id: 'emerald' as ThemeId, color: '#6BA696', label: 'Émeraude' },
                ] as const
              ).map((sw) => (
                <button
                  key={sw.id}
                  type="button"
                  title={sw.label}
                  onClick={() => onSelectTheme?.(sw.id)}
                  className="w-3.5 h-3.5 rounded-full border cursor-pointer transition-transform hover:scale-110"
                  style={{
                    backgroundColor: sw.color,
                    borderColor: theme.id === sw.id ? '#FFFFFF' : 'rgba(255,255,255,0.25)',
                  }}
                />
              ))}
            </div>

            <select
              value={layout}
              onChange={(e) => onSelectLayout?.(e.target.value as ChatLayoutId)}
              className="px-2 py-0.5 rounded-md border text-[11px] bg-black/40"
              style={{ borderColor: theme.borderSubtle, color: theme.textPrimary }}
            >
              <option value="hud">Cyber-HUD</option>
              <option value="whisper">Murmure</option>
              <option value="echo">Écho</option>
              <option value="chronicle">Chronique</option>
              <option value="flux">Flux</option>
            </select>

            <label className="flex items-center gap-1.5 text-[11px]" style={{ color: theme.textSecondary }}>
              <span>Box</span>
              <input
                type="range"
                min={0.1}
                max={0.9}
                step={0.02}
                value={comfort.bubbleOpacity}
                onChange={(e) => onChangeBubbleOpacity?.(Number(e.target.value))}
                className="w-16 accent-[#6E9BC4]"
              />
              <span className="font-mono tabular-nums" style={{ color: theme.textPrimary }}>
                {Math.round(comfort.bubbleOpacity * 100)}%
              </span>
            </label>
          </div>
        </div>
      )}

      {/* Interactive Drawer Overlay */}
      {openDrawer !== 'none' && (
        <div
          className="relative z-20 mx-3.5 mt-2 p-4 rounded-xl border shadow-2xl max-h-[250px] overflow-y-auto"
          style={{
            backgroundColor: panelBg,
            backdropFilter: `blur(${comfort.blurStrength + 4}px)`,
            borderColor: theme.borderSubtle,
          }}
        >
          <div
            className="flex items-center justify-between pb-2.5 mb-3 border-b"
            style={{ borderColor: theme.borderSubtle }}
          >
            <span className="text-sm font-semibold">
              {openDrawer === 'api' && 'Paramètres de génération & UI Theme'}
              {openDrawer === 'lorebook' && 'Lorebook / World Info'}
              {openDrawer === 'extensions' && 'Extensions — Astoria Theme'}
              {openDrawer === 'characters' && 'Personnages & Personas'}
            </span>
            <button
              type="button"
              onClick={() => setOpenDrawer('none')}
              className="p-1 rounded-md cursor-pointer"
              style={{ color: theme.textSecondary }}
              aria-label="Fermer le tiroir"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {openDrawer === 'characters' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { name: meta.botName, role: 'Bot principal · Sci-Fi / Yaoi', img: botAvatarUrl },
                { name: meta.personaName, role: 'Ton Persona masculin actif', img: userAvatarUrl },
                { name: 'Soren — Pilote d’intercepteur', role: 'PNJ · Escadron Orion', img: botAvatarUrl },
                { name: 'Vesper — Archiviste Android', role: 'PNJ · Secteur 9', img: userAvatarUrl },
              ].map((char) => (
                <div
                  key={char.name}
                  className="flex items-center gap-3 p-2.5 rounded-xl border"
                  style={{
                    backgroundColor: `rgba(${theme.bgRgb}, 0.55)`,
                    borderColor: theme.borderSubtle,
                  }}
                >
                  <img
                    src={char.img}
                    alt={char.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 object-cover shrink-0 border"
                    style={{ borderRadius: avatarRadius, borderColor: theme.borderSubtle }}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate">{char.name}</div>
                    <div className="text-[11px] truncate" style={{ color: theme.textSecondary }}>
                      {char.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {openDrawer === 'lorebook' && (
            <div className="space-y-2">
              {[
                { title: 'Station Orbitale Nébuleuse-IV', keys: 'station, passerelle, secteur 4', status: 'Actif' },
                { title: 'Protocole de Liaison Neurale', keys: 'liaison, implant, synchronisation', status: 'Constant' },
              ].map((entry) => (
                <div
                  key={entry.title}
                  className="p-2.5 rounded-xl border flex items-center justify-between gap-4"
                  style={{
                    backgroundColor: `rgba(${theme.bgRgb}, 0.55)`,
                    borderColor: theme.borderSubtle,
                  }}
                >
                  <div>
                    <div className="text-xs font-semibold">{entry.title}</div>
                    <div className="text-[11px]" style={{ color: theme.textSecondary }}>
                      Mots-clés : {entry.keys}
                    </div>
                  </div>
                  <span className="text-[11px] font-medium" style={{ color: theme.accent }}>
                    {entry.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {openDrawer === 'api' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-2.5 rounded-lg border" style={{ backgroundColor: `rgba(${theme.bgRgb}, 0.55)`, borderColor: theme.borderSubtle }}>
                <div className="mb-1" style={{ color: theme.textSecondary }}>UI Theme SillyTavern</div>
                <div className="font-semibold" style={{ color: theme.accent }}>Astoria — {theme.name}</div>
              </div>
              <div className="p-2.5 rounded-lg border" style={{ backgroundColor: `rgba(${theme.bgRgb}, 0.55)`, borderColor: theme.borderSubtle }}>
                <div className="mb-1" style={{ color: theme.textSecondary }}>Opacité des box</div>
                <div className="font-mono font-semibold" style={{ color: theme.accent }}>{Math.round(comfort.bubbleOpacity * 100)}%</div>
              </div>
              <div className="p-2.5 rounded-lg border" style={{ backgroundColor: `rgba(${theme.bgRgb}, 0.55)`, borderColor: theme.borderSubtle }}>
                <div className="mb-1" style={{ color: theme.textSecondary }}>Style actif</div>
                <div className="font-semibold uppercase">{layout}</div>
              </div>
            </div>
          )}

          {openDrawer === 'extensions' && (
            <div className="text-xs space-y-2" style={{ color: theme.textSecondary }}>
              <p style={{ color: theme.textPrimary }}>
                <strong>Astoria Theme</strong> synchronise automatiquement les 4 UI Themes natifs dans SillyTavern et ajoute le HUD Orbital + ornements d&apos;angles CSS.
              </p>
              <p>
                Ambiance : <span style={{ color: theme.accent }}>{theme.name}</span> · Box :{' '}
                <span className="font-mono">{Math.round(comfort.bubbleOpacity * 100)}%</span> · Filtre bleu :{' '}
                <span className="font-mono">{comfort.warmthFilter}%</span>
              </p>
            </div>
          )}
        </div>
      )}

      {/* Main #chat area */}
      <div className="relative z-10 flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
        {messages.map((msg) => {
          const isUser = msg.isUser;
          const authorDisplay = isUser ? meta.personaName : meta.botName;
          const activeContent = msg.swipes[msg.activeSwipe];

          const isHud = layout === 'hud';
          const isWhisper = layout === 'whisper';
          const isChronicle = layout === 'chronicle';
          const isFlux = layout === 'flux';

          const rgb = isUser ? theme.userRgb : theme.bgRgb;
          const alpha = isFlux ? Math.max(0.08, comfort.bubbleOpacity * 0.55) : comfort.bubbleOpacity;
          const cornerAccent = isUser ? theme.userAccent : theme.botAccent;

          return (
            <div
              key={msg.id}
              className="group relative transition-all"
              style={{
                maxWidth: isWhisper ? '84%' : isChronicle ? '720px' : '100%',
                marginLeft: isWhisper && isUser ? 'auto' : isChronicle ? 'auto' : undefined,
                marginRight: isWhisper && !isUser ? 'auto' : isChronicle ? 'auto' : undefined,
                padding: isChronicle ? '18px 22px' : isHud ? '16px 18px' : '14px 16px',
                borderRadius: isFlux
                  ? '0px'
                  : isHud
                    ? isUser
                      ? '16px 4px 16px 4px'
                      : '4px 16px 4px 16px'
                    : isWhisper
                      ? isUser
                        ? '14px 14px 4px 14px'
                        : '14px 14px 14px 4px'
                      : '14px',
                backgroundColor: `rgba(${rgb}, ${alpha.toFixed(2)})`,
                border: isFlux ? 'none' : `1px solid ${theme.borderSubtle}`,
                borderBottom: isFlux ? `1px solid ${theme.borderSubtle}` : undefined,
                backdropFilter: `blur(${comfort.blurStrength}px)`,
                boxShadow: isFlux ? 'none' : 'inset 0 1px 0 rgba(255,255,255,0.04)',
              }}
            >
              {/* CSS Corner Bracket Ornaments */}
              {comfort.showCornerOrnaments && !isFlux && (
                <>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t-[1.5px] border-l-[1.5px] rounded-tl-[2px] opacity-70"
                    style={{ borderColor: cornerAccent }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b-[1.5px] border-r-[1.5px] rounded-br-[2px] opacity-70"
                    style={{ borderColor: cornerAccent }}
                  />
                </>
              )}

              <div className="flex items-start gap-3.5">
                {/* Avatar */}
                <div className="shrink-0">
                  {(isUser ? !userImgError : !botImgError) ? (
                    <img
                      src={isUser ? userAvatarUrl : botAvatarUrl}
                      alt={authorDisplay}
                      referrerPolicy="no-referrer"
                      onError={() => (isUser ? setUserImgError(true) : setBotImgError(true))}
                      className="w-11 h-11 object-cover border"
                      style={{
                        borderRadius: avatarRadius,
                        borderColor: cornerAccent,
                      }}
                    />
                  ) : (
                    <div
                      className="w-11 h-11 flex items-center justify-center border text-xs font-semibold"
                      style={{
                        borderRadius: avatarRadius,
                        backgroundColor: `rgba(${theme.bgRgb}, 0.7)`,
                        borderColor: cornerAccent,
                        color: cornerAccent,
                      }}
                    >
                      {authorDisplay.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                </div>

                {/* Message block */}
                <div className="flex-1 min-w-0">
                  <div
                    className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b"
                    style={{ borderColor: 'rgba(255,255,255,0.06)' }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-sm font-semibold truncate" style={{ color: cornerAccent }}>
                        {authorDisplay}
                      </span>
                      {isHud && (
                        <span
                          className="text-[10px] font-mono tracking-wider opacity-70"
                          style={{ color: theme.textSecondary }}
                        >
                          · {isUser ? 'PERSONA' : 'BOT'}
                        </span>
                      )}
                      <span className="text-[11px] font-mono" style={{ color: theme.textSecondary }}>
                        {msg.timestamp}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 opacity-55 group-hover:opacity-100 transition-opacity">
                      <button
                        type="button"
                        title="Éditer"
                        className="p-1 rounded hover:bg-white/5 cursor-pointer"
                        style={{ color: theme.textSecondary }}
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        title="Copier"
                        className="p-1 rounded hover:bg-white/5 cursor-pointer"
                        style={{ color: theme.textSecondary }}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      {!isUser && (
                        <button
                          type="button"
                          onClick={() => handleSwipe(msg.id, 1)}
                          title="Régénérer / Swipe"
                          className="p-1 rounded hover:bg-white/5 cursor-pointer"
                          style={{ color: theme.textSecondary }}
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Message text */}
                  <div
                    className="space-y-2 select-text"
                    style={{
                      fontSize: `${comfort.fontSize}px`,
                      lineHeight: comfort.lineHeight,
                      color: theme.textPrimary,
                    }}
                  >
                    {activeContent.narrationBefore && (
                      <p className="italic" style={{ color: theme.textNarration }}>
                        {activeContent.narrationBefore}
                      </p>
                    )}
                    {activeContent.commTag && comfort.highReadabilityDialogue && (
                      <p>
                        <span
                          className="inline-block px-1.5 py-0.5 rounded text-[0.88em] font-mono"
                          style={{
                            color: theme.accent,
                            backgroundColor: theme.accentSoft,
                          }}
                        >
                          {activeContent.commTag}
                        </span>
                      </p>
                    )}
                    <p
                      style={{
                        color: comfort.highReadabilityDialogue ? theme.textDialogue : theme.textPrimary,
                        fontWeight: comfort.highReadabilityDialogue ? 500 : 400,
                      }}
                    >
                      {activeContent.dialogue}
                    </p>
                  </div>

                  {/* Swipes */}
                  {msg.swipes.length > 1 && (
                    <div className="flex items-center gap-2 mt-2.5 text-xs" style={{ color: theme.textSecondary }}>
                      <button
                        type="button"
                        onClick={() => handleSwipe(msg.id, -1)}
                        className="p-1 rounded hover:bg-white/5 cursor-pointer"
                        aria-label="Réponse précédente"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono text-[11px] tabular-nums">
                        {msg.activeSwipe + 1}/{msg.swipes.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSwipe(msg.id, 1)}
                        className="p-1 rounded hover:bg-white/5 cursor-pointer"
                        aria-label="Réponse suivante"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* #send_form */}
      <form
        onSubmit={handleSend}
        className="relative z-20 mx-4 mb-3 flex items-center gap-2 px-3 py-2 rounded-2xl border"
        style={{
          backgroundColor: panelBg,
          backdropFilter: `blur(${comfort.blurStrength}px)`,
          borderColor: theme.borderSubtle,
        }}
      >
        {comfort.showCornerOrnaments && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 left-1.5 w-2 h-2 border-t border-l opacity-65"
              style={{ borderColor: theme.accent }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 right-1.5 w-2 h-2 border-b border-r opacity-65"
              style={{ borderColor: theme.accent }}
            />
          </>
        )}
        <button
          type="button"
          onClick={() => toggleDrawer('extensions')}
          className="p-2 rounded-lg transition-colors cursor-pointer"
          style={{ color: theme.textSecondary }}
          title="Menu Extensions"
        >
          <Sparkles className="w-4 h-4" />
        </button>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={`Écrire en tant que ${meta.personaName} (teste une réplique RP)...`}
          className="flex-1 bg-transparent border-none outline-none text-sm"
          style={{
            color: theme.textPrimary,
            fontSize: `${Math.min(16, comfort.fontSize)}px`,
          }}
        />
        <button
          type="submit"
          className="p-2 rounded-lg transition-colors cursor-pointer"
          style={{
            backgroundColor: theme.accentSoft,
            color: theme.accent,
          }}
          title="Envoyer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      {/* Sample SillyTavern Popup Modal */}
      {showModal && (
        <div className="absolute inset-0 z-30 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="w-full max-w-md p-5 rounded-2xl border shadow-2xl space-y-3"
            style={{
              backgroundColor: `rgba(${theme.bgRgb}, 0.92)`,
              borderColor: theme.borderSubtle,
              color: theme.textPrimary,
            }}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-base font-semibold">UI Theme &amp; Modale SillyTavern</h4>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1 rounded-md cursor-pointer"
                style={{ color: theme.textSecondary }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: theme.textSecondary }}>
              Les 4 UI Themes JSON sont enregistrés automatiquement dans SillyTavern et chaque fenêtre adopte la palette{' '}
              <span style={{ color: theme.accent }}>{theme.name}</span>.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-3.5 py-2 rounded-lg text-xs font-medium border cursor-pointer"
                style={{
                  backgroundColor: `rgba(${theme.bgRgb}, 0.7)`,
                  borderColor: theme.borderSubtle,
                  color: theme.textPrimary,
                }}
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: theme.accent,
                  color: '#0B0D12',
                }}
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
