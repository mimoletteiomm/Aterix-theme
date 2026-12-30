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
  ThemePalette,
} from '../types/theme';

interface SillyTavernPreviewProps {
  theme: ThemePalette;
  layout: ChatLayoutId;
  comfort: ComfortSettings;
  meta: ExtensionMeta;
  botAvatarUrl: string;
  userAvatarUrl: string;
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
      {/* Background image — 100% pure by default (0% dim overlay unless adjusted) */}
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
      {comfort.bgDimOpacity > 0 && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundColor: `rgba(8, 10, 15, ${comfort.bgDimOpacity})`,
          }}
        />
      )}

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
                    className="w-11 h-14 object-cover shrink-0 border rounded-lg"
                    style={{ borderColor: theme.borderSubtle }}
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
                <div className="mb-1" style={{ color: theme.textSecondary }}>Style Moonlit</div>
                <div className="font-semibold uppercase">{layout}</div>
              </div>
            </div>
          )}

          {openDrawer === 'extensions' && (
            <div className="text-xs space-y-2" style={{ color: theme.textSecondary }}>
              <p style={{ color: theme.textPrimary }}>
                Tous les réglages sont rangés proprement ici dans <strong>Extensions → Astoria Theme</strong> (aucune boîte intrusive dans ton chat).
              </p>
              <p>
                Ambiance : <span style={{ color: theme.accent }}>{theme.name}</span> · Style :{' '}
                <span className="font-semibold uppercase">{layout}</span> · Opacité box :{' '}
                <span className="font-mono">{Math.round(comfort.bubbleOpacity * 100)}%</span>
              </p>
            </div>
          )}
        </div>
      )}

      {/* Main #chat area — ZERO overlay HUD box inside chat! */}
      <div className="relative z-10 flex-1 overflow-y-auto px-4 py-5 space-y-4">
        {messages.map((msg) => {
          const isUser = msg.isUser;
          const authorDisplay = isUser ? meta.personaName : meta.botName;
          const activeContent = msg.swipes[msg.activeSwipe];

          const isEcho = layout === 'echo';
          const isWhisper = layout === 'whisper';
          const isRipple = layout === 'ripple';
          const isTide = layout === 'tide';
          const isHush = layout === 'hush';

          const rgb = isUser ? theme.userRgb : theme.bgRgb;
          const cornerAccent = isUser ? theme.userAccent : theme.botAccent;

          const cardPadding = isRipple ? '0px' : isHush ? '20px 24px' : '16px 18px';
          const cardRadius = isTide
            ? isUser
              ? '16px 16px 4px 16px'
              : '16px 16px 16px 4px'
            : '16px';

          const avatarStyle: React.CSSProperties = isEcho
            ? {
                width: '104px',
                height: '160px',
                borderRadius: '12px',
                WebkitMaskImage: 'linear-gradient(to bottom, #000 76%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, #000 76%, transparent 100%)',
              }
            : isWhisper
              ? {
                  width: '92px',
                  height: '124px',
                  marginLeft: '-18px',
                  marginTop: '-16px',
                  marginBottom: '-16px',
                  borderRadius: '14px 0 0 0',
                  border: 'none',
                  WebkitMaskImage:
                    'linear-gradient(135deg, rgba(0,0,0,0.95) 36%, rgba(0,0,0,0) 96%)',
                  maskImage:
                    'linear-gradient(135deg, rgba(0,0,0,0.95) 36%, rgba(0,0,0,0) 96%)',
                }
              : isRipple
                ? {
                    width: '112px',
                    height: '100%',
                    minHeight: '168px',
                    borderRadius: '0px',
                    border: 'none',
                    borderRight: `1px solid ${theme.borderSubtle}`,
                  }
                : isTide
                  ? {
                      width: '48px',
                      height: '48px',
                      borderRadius: '9999px',
                    }
                  : {
                      width: '38px',
                      height: '38px',
                      borderRadius: '8px',
                    };

          return (
            <div
              key={msg.id}
              className="group relative overflow-hidden transition-all"
              style={{
                maxWidth: isTide ? '82%' : isHush ? '760px' : '100%',
                marginLeft: isTide && isUser ? 'auto' : isHush ? 'auto' : undefined,
                marginRight: isTide && !isUser ? 'auto' : isHush ? 'auto' : undefined,
                padding: cardPadding,
                borderRadius: cardRadius,
                background: `linear-gradient(135deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0) 42%), rgba(${rgb}, ${comfort.bubbleOpacity.toFixed(
                  2
                )})`,
                border: `1px solid ${theme.borderSubtle}`,
                backdropFilter: `blur(${comfort.blurStrength}px)`,
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 10px 28px rgba(0,0,0,0.18)',
              }}
            >
              {/* CSS Corner Bracket Ornaments */}
              {comfort.showCornerOrnaments && (
                <>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1.5 left-1.5 w-3 h-3 border-t-[1.5px] border-l-[1.5px] rounded-tl-[3px] opacity-70 z-10"
                    style={{ borderColor: cornerAccent }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1.5 right-1.5 w-3 h-3 border-b-[1.5px] border-r-[1.5px] rounded-br-[3px] opacity-70 z-10"
                    style={{ borderColor: cornerAccent }}
                  />
                </>
              )}

              <div
                className={`flex ${isRipple ? 'items-stretch' : 'items-start'} ${
                  isTide && isUser ? 'flex-row-reverse' : ''
                } gap-4`}
              >
                {/* Portrait / Avatar */}
                <div className="shrink-0">
                  {(isUser ? !userImgError : !botImgError) ? (
                    <img
                      src={isUser ? userAvatarUrl : botAvatarUrl}
                      alt={authorDisplay}
                      referrerPolicy="no-referrer"
                      onError={() => (isUser ? setUserImgError(true) : setBotImgError(true))}
                      className="object-cover border"
                      style={{
                        borderColor: cornerAccent,
                        ...avatarStyle,
                      }}
                    />
                  ) : (
                    <div
                      className="w-16 h-24 flex items-center justify-center border text-xs font-semibold rounded-xl"
                      style={{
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
                <div className={`flex-1 min-w-0 ${isRipple ? 'p-4' : ''}`}>
                  <div
                    className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b"
                    style={{ borderColor: 'rgba(255,255,255,0.06)' }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-sm font-semibold truncate" style={{ color: cornerAccent }}>
                        {authorDisplay}
                      </span>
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
