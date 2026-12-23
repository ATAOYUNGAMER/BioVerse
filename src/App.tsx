import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { BiochemistryPage } from './components/BiochemistryPage';
import { DomainsPage } from './components/DomainsPage';
import { EvolutionPage } from './components/EvolutionPage';
import { EverydayBiologyPage } from './components/EverydayBiologyPage';
import { PlantCarePage } from './components/PlantCarePage';
import { ScientistsPage } from './components/ScientistsPage';
import { Grade9HubPage } from './components/grade9/Grade9HubPage';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { HumanBiologyPage } from './components/HumanBiologyPage';
import { LanguagePickerModal } from './components/LanguagePickerModal';
import { LabsHubPage } from './components/labs/LabsHubPage';
import { OrganismsPage } from './components/OrganismsPage';
import { SearchPage } from './components/SearchPage';
import { SettingsPage } from './components/SettingsPage';
import { ToolsPage } from './components/ToolsPage';
import { VirusesPage } from './components/VirusesPage';
import { BioverseProvider, useBioverse } from './context/BioverseContext';
import { BiyoAiPage } from './components/BiyoAiPage';
import { BiyoAiFloating } from './components/BiyoAiFloating';

const BioverseShell: React.FC = () => {
  const { activeSection, toast, lang, isRtl, aiTranslating, settings, t, loc, showToast } = useBioverse();
  const [downloadingSource, setDownloadingSource] = useState(false);

  const fetchZipBlob = async (url: string): Promise<Blob> => {
    const response = await fetch(url, { cache: 'no-store' });
    const contentType = response.headers.get('content-type') ?? '';
    if (!response.ok || !contentType.includes('zip')) {
      throw new Error(`${url} → HTTP ${response.status} (${contentType || 'bilinmeyen içerik'})`);
    }
    const blob = await response.blob();
    if (blob.size === 0) throw new Error('Boş arşiv');
    return blob;
  };

  const saveBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const handleDownloadSource = async () => {
    if (downloadingSource) return;
    setDownloadingSource(true);
    try {
      let blob: Blob;
      try {
        blob = await fetchZipBlob('/api/download-source');
      } catch {
        // Static hosting fallback: the archive generated at build time.
        blob = await fetchZipBlob('/bioverse-kaynak-kodlari.zip');
      }
      saveBlob(blob, 'bioverse-kaynak-kodlari.zip');
      showToast(
        loc({
          tr: 'Kaynak kodları (.zip) indiriliyor.',
          en: 'Downloading source code (.zip).',
        }),
      );
    } catch {
      showToast(
        loc({
          tr: 'Kaynak arşivi şu anda indirilemiyor; lütfen daha sonra tekrar deneyin.',
          en: 'The source archive is unavailable right now; please try again later.',
        }),
      );
    } finally {
      setDownloadingSource(false);
    }
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomePage />;
      case 'organisms':
        return <OrganismsPage />;
      case 'viruses':
        return <VirusesPage />;
      case 'human-biology':
        return <HumanBiologyPage />;
      case 'biochemistry':
        return <BiochemistryPage />;
      case 'cell-molecular':
      case 'genetics':
      case 'ecology':
      case 'discover':
        return <DomainsPage section={activeSection} />;
      case 'grade9':
        return <Grade9HubPage />;
      case 'scientists':
        return <ScientistsPage />;
      case 'everyday-biology':
        return <EverydayBiologyPage />;
      case 'evolution':
        return <EvolutionPage />;
      case 'plant-care':
        return <PlantCarePage />;
      case 'search':
        return <SearchPage />;
      case 'tools':
        return <ToolsPage />;
      case 'labs':
        return <LabsHubPage />;
      case 'settings':
        return <SettingsPage />;
      case 'biyo-ai':
        return <BiyoAiPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      lang={lang}
      className="relative min-h-screen flex flex-col overflow-x-clip text-slate-900 dark:text-slate-100 transition-colors"
    >
      {/* Dinamik adayla uyumlu ışık halkaları */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="bio-orb -top-40 -start-32 h-[28rem] w-[28rem] bg-blue-500/20 dark:bg-blue-500/25" />
        <div className="bio-orb top-1/3 -end-32 h-[26rem] w-[26rem] bg-violet-500/15 dark:bg-violet-600/20" />
        <div className="bio-orb -bottom-40 start-1/3 h-[24rem] w-[24rem] bg-cyan-400/15 dark:bg-cyan-500/15" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />
        {aiTranslating && (
          <div role="status" aria-live="polite" className="px-3">
            <div className="max-w-[1320px] mx-auto rounded-full border border-blue-500/20 dark:border-blue-400/20 bg-white/70 dark:bg-white/[0.06] backdrop-blur-xl px-4 py-1.5 text-xs shadow-[0_14px_34px_-24px_rgba(37,99,235,0.6)]">
              <div className="flex items-center gap-2 font-medium text-blue-700 dark:text-blue-200">
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                <span>{t('lang.aiTranslating')}</span>
              </div>
            </div>
          </div>
        )}
        <main
          key={activeSection}
          className={`bio-page flex-1 w-full max-w-[1320px] mx-auto px-3 sm:px-6 lg:px-8 ${settings.density === 'compact' ? 'pt-4' : 'pt-6'} pb-24 md:pb-10`}
        >
          {renderSection()}
        </main>
        <footer className="relative mt-14 px-3 sm:px-6 lg:px-8 pb-24 md:pb-10">
          <div className="max-w-[1320px] mx-auto bio-panel bio-panel-round px-5 sm:px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-5 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 grid place-items-center text-white font-display font-black text-lg shadow-[0_12px_28px_-10px_rgba(37,99,235,0.75)] ring-1 ring-white/25">
                B
              </span>
              <div>
                <div className="font-display font-extrabold tracking-tight text-base bg-gradient-to-r from-slate-900 via-blue-700 to-sky-600 dark:from-white dark:via-blue-100 dark:to-cyan-200 bg-clip-text text-transparent">
                  BIOVERSE
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {loc({ tr: 'Dijital Biyoloji Atlası', en: 'Digital Biology Atlas' })}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="hidden lg:inline text-slate-500 dark:text-slate-400">
                {loc({ tr: 'Latince taksonomi ve SI birimleri korunur.', en: 'Latin taxonomy and SI units are preserved.' })}
              </span>
              <button
                type="button"
                onClick={handleDownloadSource}
                disabled={downloadingSource}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-900/10 dark:border-white/12 bg-white/70 dark:bg-white/[0.06] text-slate-700 dark:text-slate-100 hover:border-blue-500/50 hover:text-blue-700 dark:hover:text-blue-200 hover:shadow-[0_14px_30px_-18px_rgba(37,99,235,0.7)] font-semibold transition-all disabled:opacity-60 cursor-pointer"
              >
                {downloadingSource ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5" />
                )}
                <span>
                  {downloadingSource
                    ? loc({ tr: 'Hazırlanıyor...', en: 'Preparing...' })
                    : loc({ tr: 'Kaynak kodlarını indir', en: 'Download source code' })}
                </span>
              </button>
            </div>
          </div>
        </footer>
      </div>
      <BiyoAiFloating />
      <LanguagePickerModal />
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-6 md:end-24 end-5 z-50 rounded-full bg-slate-950/95 text-white px-5 py-3 text-xs font-semibold shadow-[0_18px_40px_-14px_rgba(2,6,23,0.7)] border border-white/15 backdrop-blur-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <BioverseProvider>
      <BioverseShell />
    </BioverseProvider>
  );
}
