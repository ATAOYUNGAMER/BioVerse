import React, { useMemo } from 'react';
import { ArrowRight, Dna, FlaskConical, Leaf, Microscope } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { DOMAIN_TOPICS } from '../data/domainsAndTools';
import { BiologicalAnimationStage } from './BiologicalAnimationStage';
import { Cell3DViewer } from './Cell3DViewer';
import { CellDivisionLab } from './labs/CellDivisionLab';
import { ChloroplastPhotosynthesisLab } from './labs/ChloroplastPhotosynthesisLab';
import { MicroscopeScaleLab } from './labs/MicroscopeScaleLab';
import { PhylogenyAndRangeLab } from './labs/PhylogenyAndRangeLab';
import { ProcessSimulatorLab } from './labs/ProcessSimulatorLab';
import { DetailActionBar } from './DetailActionBar';
import { SourcesPanel } from './SourcesPanel';

interface DomainsPageProps {
  section: 'cell-molecular' | 'genetics' | 'ecology' | 'discover';
}

export const DomainsPage: React.FC<DomainsPageProps> = ({ section }) => {
  const { selectedId, navigate, theme, settings, lang, t, loc } = useBioverse();

  const matchingTopics = useMemo(() => {
    if (section === 'cell-molecular') return DOMAIN_TOPICS.filter((d) => d.domain === 'cell-molecular');
    if (section === 'genetics') return DOMAIN_TOPICS.filter((d) => d.domain === 'genetics');
    if (section === 'ecology') return DOMAIN_TOPICS.filter((d) => d.domain === 'ecology' || d.domain === 'evolution');
    return DOMAIN_TOPICS.filter((d) => d.domain === 'other-disciplines').length > 0 && section === 'discover'
      ? [...DOMAIN_TOPICS.filter((d) => d.domain === 'other-disciplines'), ...DOMAIN_TOPICS.filter((d) => d.domain !== 'other-disciplines')]
      : DOMAIN_TOPICS;
  }, [section]);

  const activeTopic = useMemo(() => {
    if (selectedId) {
      const found = matchingTopics.find((m) => m.id === selectedId);
      if (found) return found;
    }
    return matchingTopics[0];
  }, [selectedId, matchingTopics]);

  const sectionHeader = {
    'cell-molecular': {
      title: t('nav.cellMolecular'),
      subtitle: loc({
        tr: 'Ökaryotik ve prokaryotik hücreler, 13 hücre mimarisi, zar taşınımı, apoptoz, kloroplast fotosentezi ve hücresel solunum.',
        en: 'Eukaryotic and prokaryotic cells, membrane transport, apoptosis, chloroplast photosynthesis, and cellular respiration.',
      }),
      icon: <FlaskConical className="w-5 h-5 text-emerald-600" />,
    },
    genetics: {
      title: t('nav.genetics'),
      subtitle: loc({
        tr: 'DNA replikasyonu, transkripsiyon-translasyon, mayoz krossing-over, Mendel kalıtımı, epigenetik ve CRISPR-Cas9.',
        en: 'DNA replication, transcription-translation, meiotic crossing-over, Mendelian genetics, epigenetics, and CRISPR-Cas9.',
      }),
      icon: <Dna className="w-5 h-5 text-indigo-600" />,
    },
    ecology: {
      title: t('nav.ecology'),
      subtitle: loc({
        tr: 'Ekosistemler, lojistik popülasyon büyümesi, karbon/azot döngüleri, besin ağları, biyomlar ve filogenetik evrim.',
        en: 'Ecosystems, logistic carrying capacity, carbon/nitrogen cycles, food webs, biomes, and evolutionary phylogeny.',
      }),
      icon: <Leaf className="w-5 h-5 text-green-600" />,
    },
    discover: {
      title: t('nav.discover'),
      subtitle: loc({
        tr: 'Botanik, Zooloji, Mikrobiyoloji, İmmünoloji, Deniz Biyolojisi, Paleontoloji, Biyoteknoloji (CRISPR) ve Ölçek Laboratuvarı.',
        en: 'Botany, Zoology, Microbiology, Immunology, Marine Biology, Paleontology, Biotechnology (CRISPR), and Scale Workbench.',
      }),
      icon: <Microscope className="w-5 h-5 text-sky-600" />,
    },
  }[section];

  return (
    <div className="space-y-6 pb-16">
      <div className="relative overflow-hidden rounded-[2rem] bio-panel-strong px-5 sm:px-6 py-5 flex flex-wrap items-start justify-between gap-4">
        <div className="absolute -top-24 -end-16 w-64 h-64 rounded-full bg-sky-400/15 blur-[80px]" aria-hidden="true" />
        <div className="relative flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-white/60 dark:bg-white/10 shrink-0">{sectionHeader.icon}</div>
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              {sectionHeader.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 max-w-3xl">{sectionHeader.subtitle}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            navigate(
              'labs',
              section === 'genetics' ? 'division' : section === 'ecology' ? 'phylogeny' : 'cell-3d',
            )
          }
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shrink-0"
        >
          {loc({ tr: '3D Laboratuvar Merkezini Aç', en: 'Open 3D Interactive Labs' })}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Topic Selector */}
      <div className="flex flex-wrap gap-2">
        {matchingTopics.map((topic) => {
          const active = activeTopic?.id === topic.id;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => navigate(section, topic.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                active
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-emerald-400'
              }`}
            >
              {loc(topic.title)}
            </button>
          );
        })}
      </div>

      {section === 'cell-molecular' && (
        <div className="space-y-6">
          <Cell3DViewer lang={lang} isDark={theme === 'dark'} />
          <ChloroplastPhotosynthesisLab lang={lang} isDark={theme === 'dark'} />
        </div>
      )}
      {section === 'genetics' && <CellDivisionLab lang={lang} isDark={theme === 'dark'} />}
      {section === 'ecology' && (
        <div className="space-y-6">
          <PhylogenyAndRangeLab
            lang={lang}
            isDark={theme === 'dark'}
            onSelectOrganism={(id) => navigate('organisms', id)}
          />
          <ProcessSimulatorLab lang={lang} isDark={theme === 'dark'} />
        </div>
      )}
      {section === 'discover' && <MicroscopeScaleLab lang={lang} />}

      {activeTopic && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400">{activeTopic.subbranch}</div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{loc(activeTopic.title)}</h2>
              </div>
              <DetailActionBar
                item={{
                  id: activeTopic.id,
                  entityType: 'domain-topic',
                  title: loc(activeTopic.title),
                  scientificName: activeTopic.subbranch,
                }}
                shareHash={`#${section}/${activeTopic.id}`}
              />
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{loc(activeTopic.summary)}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {activeTopic.keyPrinciples.map((p, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 p-3.5 text-sm text-slate-700 dark:text-slate-200"
                >
                  <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400 me-2">0{idx + 1}</span>
                  {loc(p)}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {activeTopic.keyMetrics.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 flex items-center justify-between"
                >
                  <span className="text-xs text-slate-500">{loc(m.label)}</span>
                  <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tabular-nums">{m.value}</span>
                </div>
              ))}
            </div>
          </div>

          {activeTopic.animationType && (
            <BiologicalAnimationStage
              animationType={activeTopic.animationType}
              title={loc(activeTopic.title)}
              lang={lang}
              autoPlay={settings.autoPlayAnimations}
              isDark={theme === 'dark'}
            />
          )}

          <SourcesPanel sources={activeTopic.sources} />
        </div>
      )}
    </div>
  );
};
