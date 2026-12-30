import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, FileCode2 } from 'lucide-react';
import {
  ExtensionBundleInput,
  generateIndexJs,
  generateManifestJson,
  generateReadmeMd,
  generateSettingsHtml,
  generateStyleCss,
  generateThemePresetJson,
} from '../utils/stExtensionGenerator';

interface CodeExportPanelProps {
  bundleInput: ExtensionBundleInput;
  onDownloadZip: () => void;
  isExporting: boolean;
}

type InspectFileKey = 'manifest' | 'index' | 'settings' | 'style' | 'preset' | 'readme';

export const CodeExportPanel: React.FC<CodeExportPanelProps> = ({
  bundleInput,
  onDownloadZip,
  isExporting,
}) => {
  const [activeFile, setActiveFile] = useState<InspectFileKey>('style');
  const [copied, setCopied] = useState(false);

  const files = useMemo(
    () => ({
      manifest: {
        name: 'manifest.json',
        content: generateManifestJson(bundleInput.meta),
      },
      index: {
        name: 'index.js',
        content: generateIndexJs(bundleInput),
      },
      settings: {
        name: 'settings.html',
        content: generateSettingsHtml(),
      },
      style: {
        name: 'style.css',
        content: generateStyleCss(bundleInput),
      },
      preset: {
        name: `themes/Astoria-${bundleInput.activeTheme}.json`,
        content: generateThemePresetJson(bundleInput.customThemes[bundleInput.activeTheme]),
      },
      readme: {
        name: 'README.md',
        content: generateReadmeMd(bundleInput.meta),
      },
    }),
    [bundleInput]
  );

  const current = files[activeFile];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard ignored
    }
  };

  return (
    <div className="space-y-5">
      <div className="p-5 rounded-2xl bg-[#12151E] border border-slate-400/15 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-[#E2E6F2]">
              Extension SillyTavern prête (avec mise à jour automatique)
            </h2>
            <p className="text-xs text-[#949DB5] max-w-2xl leading-relaxed">
              Les fichiers SillyTavern (<span className="font-mono text-[#DCE0EC]">manifest.json</span> avec{' '}
              <span className="font-mono text-[#6BA696]">auto_update: true</span>,{' '}
              <span className="font-mono text-[#DCE0EC]">index.js</span>,{' '}
              <span className="font-mono text-[#DCE0EC]">settings.html</span>,{' '}
              <span className="font-mono text-[#DCE0EC]">style.css</span> et{' '}
              <span className="font-mono text-[#DCE0EC]">assets/</span>) sont déjà placés à la racine du projet pour fonctionner dès ta synchronisation GitHub.
            </p>
          </div>
          <button
            type="button"
            onClick={onDownloadZip}
            disabled={isExporting}
            className="px-5 py-2.5 rounded-xl bg-[#6E9BC4] hover:bg-[#7CA8C8] disabled:opacity-60 text-[#0B0D12] text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            {isExporting ? 'Création du ZIP...' : 'Télécharger le ZIP'}
          </button>
        </div>

        <div className="p-3.5 rounded-xl bg-[#0B0D13] border border-slate-400/10 text-xs text-[#B8C0D4] space-y-1.5 leading-relaxed">
          <div className="font-semibold text-[#E2E6F2]">
            Installer dans SillyTavern sans Termux :
          </div>
          <p>
            1. Synchronise ce projet vers GitHub depuis le bouton <strong>GitHub</strong> dans le chat, puis copie l&apos;URL de ton dépôt (ex. <span className="font-mono text-[#DCE0EC]">https://github.com/ton-pseudo/ton-depot</span>).
          </p>
          <p>
            2. Dans SillyTavern → <strong>Extensions → Install Extension</strong>, colle simplement ce lien GitHub. Grâce à <span className="font-mono text-[#6BA696]">auto_update: true</span>, SillyTavern téléchargera et mettra à jour le thème tout seul à l&apos;avenir.
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-[#12151E] border border-slate-400/15 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-400/10 bg-[#0E1118]">
          <div className="flex flex-wrap items-center gap-1.5">
            {(Object.keys(files) as InspectFileKey[]).map((key) => {
              const active = key === activeFile;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveFile(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1D2436] text-[#E2E6F2] border border-[#6E9BC4]/40'
                      : 'text-[#949DB5] hover:text-[#DCE0EC]'
                  }`}
                >
                  {files[key].name}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-lg bg-[#1A1E2B] hover:bg-[#23293A] text-xs text-[#DCE0EC] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#6BA696]" />
                Copié
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copier ce fichier
              </>
            )}
          </button>
        </div>

        <div className="p-4 max-h-[520px] overflow-auto bg-[#0A0C11]">
          <div className="flex items-center gap-2 text-[11px] text-[#949DB5] mb-2 font-mono">
            <FileCode2 className="w-3.5 h-3.5" />
            <span>{current.name}</span>
          </div>
          <pre className="text-xs font-mono text-[#CFD6E8] leading-relaxed whitespace-pre-wrap">
            {current.content}
          </pre>
        </div>
      </div>
    </div>
  );
};
