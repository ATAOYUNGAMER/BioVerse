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
          fa: 'در حال دانلود کد منبع (.zip).',
          ar: 'جارٍ تنزيل الشيفرة المصدرية (.zip).',
        }),
      );
    } catch {
      showToast(
        loc({
          tr: 'Kaynak arşivi şu anda indirilemiyor; lütfen daha sonra tekrar deneyin.',
          en: 'The source archive is unavailable right now; please try again later.',
          fa: 'آرشیو منبع در حال حاضر قابل دانلود نیست.',
          ar: 'أرشيف المصدر غير متاح الآن، حاول لاحقاً.',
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
      default:
        return <HomePage />;
    }
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      lang={lang}
      className="relative min-h-screen flex flex-col text-slate-900 dark:text-slate-100 transition-colors"
    >
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />
        {aiTranslating && (
          <div role="status" aria-live="polite" className="px-3">
            <div className="max-w-[1320px] mx-auto rounded-lg border border-teal-600/20 bg-teal-600/5 px-4 py-1.5 text-xs">
              <div className="flex items-center gap-2 font-medium text-teal-800 dark:text-teal-200">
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
        <footer className="relative mt-12 border-t border-slate-200/70 dark:border-white/5 px-3 sm:px-6 lg:px-8 pb-24 md:pb-8">
          <div className="max-w-[1320px] mx-auto py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-teal-700 dark:bg-teal-500 grid place-items-center text-white dark:text-slate-950 font-display font-bold text-sm">
                B
              </span>
              <div>
                <div className="font-display font-bold tracking-tight text-slate-800 dark:text-slate-100">
                  BIOVERSE
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {loc({ tr: 'Dijital Biyoloji Atlası', en: 'Digital Biology Atlas' })}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <span className="hidden md:inline">
                {loc({ tr: 'Latince taksonomi ve SI birimleri korunur.', en: 'Latin taxonomy and SI units are preserved.' })}
              </span>
              <button
                type="button"
                onClick={handleDownloadSource}
                disabled={downloadingSource}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-teal-600/60 hover:text-teal-700 dark:hover:text-teal-300 font-semibold transition-colors disabled:opacity-60 cursor-pointer"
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
      <LanguagePickerModal />
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-6 end-5 z-50 rounded-xl bg-slate-900 text-white px-4 py-3 text-xs font-semibold shadow-xl border border-white/10"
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
