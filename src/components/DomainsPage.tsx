import React, { useMemo } from 'react';
import { ArrowRight, Dna, FlaskConical, Leaf, Microscope, Sparkles } from 'lucide-react';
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
      icon: <FlaskConical className="w-5 h-5" />,
      tone: 'from-blue-600 to-cyan-500',
      orbA: 'bg-blue-500/25',
      orbB: 'bg-cyan-400/15',
    },
    genetics: {
      title: t('nav.genetics'),
      subtitle: loc({
        tr: 'DNA replikasyonu, transkripsiyon-translasyon, mayoz krossing-over, Mendel kalıtımı, epigenetik ve CRISPR-Cas9.',
        en: 'DNA replication, transcription-translation, meiotic crossing-over, Mendelian genetics, epigenetics, and CRISPR-Cas9.',
      }),
      icon: <Dna className="w-5 h-5" />,
      tone: 'from-indigo-600 to-violet-500',
      orbA: 'bg-indigo-500/25',
      orbB: 'bg-violet-500/15',
    },
    ecology: {
      title: t('nav.ecology'),
      subtitle: loc({
        tr: 'Ekosistemler, lojistik popülasyon büyümesi, karbon/azot döngüleri, besin ağları, biyomlar ve filogenetik evrim.',
        en: 'Ecosystems, logistic carrying capacity, carbon/nitrogen cycles, food webs, biomes, and evolutionary phylogeny.',
      }),
      icon: <Leaf className="w-5 h-5" />,
      tone: 'from-emerald-600 to-teal-500',
      orbA: 'bg-emerald-500/20',
      orbB: 'bg-teal-400/15',
    },
    discover: {
      title: t('nav.discover'),
      subtitle: loc({
        tr: 'Botanik, Zooloji, Mikrobiyoloji, İmmünoloji, Deniz Biyolojisi, Paleontoloji, Biyoteknoloji (CRISPR) ve Ölçek Laboratuvarı.',
        en: 'Botany, Zoology, Microbiology, Immunology, Marine Biology, Paleontology, Biotechnology (CRISPR), and Scale Workbench.',
      }),
      icon: <Microscope className="w-5 h-5" />,
      tone: 'from-sky-600 to-blue-500',
      orbA: 'bg-sky-500/25',
      orbB: 'bg-blue-500/15',
    },
  }[section];

  return (
    <div className="space-y-4 sm:space-y-5 pb-16">
      <section className="bio-card relative overflow-hidden rounded-[2.4rem] sm:rounded-[3rem] px-5 sm:px-8 lg:px-10 py-7 sm:py-9 flex flex-wrap items-center justify-between gap-5">
        <div className={`bio-orb -top-24 -end-16 h-72 w-72 ${sectionHeader.orbA}`} aria-hidden="true" />
        <div className={`bio-orb -bottom-28 -start-16 h-72 w-72 ${sectionHeader.orbB}`} aria-hidden="true" />
        <div className="relative flex items-start gap-4 max-w-3xl">
          <span className={`w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-full bg-gradient-to-br ${sectionHeader.tone} text-white grid place-items-center ring-1 ring-white/25 shadow-[0_14px_30px_-12px_rgb(var(--bio-cta-glow)/0.7)]`}>
            {sectionHeader.icon}
          </span>
          <div>
            <span className="bio-chip mb-2.5">
              <Sparkles className="w-3 h-3" />
              {loc({ tr: 'Biyoloji alanı', en: 'Biology field' })}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold bio-text-gradient tracking-tight leading-[1.08]">
              {sectionHeader.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{sectionHeader.subtitle}</p>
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
          className="bio-cta relative inline-flex items-center gap-2 px-4.5 py-2.5 rounded-full text-white text-sm font-semibold shrink-0"
        >
          {loc({ tr: '3D Laboratuvarı Aç', en: 'Open 3D Lab' })}
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </button>
      </section>

      {/* Topic Selector */}
      <nav
        className="bio-card rounded-[2rem] sm:rounded-[2.6rem] p-2 sm:p-2.5 flex flex-wrap gap-1.5"
        aria-label={loc({ tr: 'Konu seçici', en: 'Topic picker' })}
      >
        {matchingTopics.map((topic) => {
          const active = activeTopic?.id === topic.id;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => navigate(section, topic.id)}
              aria-current={active ? 'page' : undefined}
              className={`px-3.5 py-2 rounded-full text-[12px] font-semibold transition-all ${
                active
                  ? 'bio-cta text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-blue-500/[0.08] dark:hover:bg-white/[0.07]'
              }`}
            >
              {loc(topic.title)}
            </button>
          );
        })}
      </nav>

      {section === 'cell-molecular' && (
        <div className="space-y-4 sm:space-y-5">
          <Cell3DViewer lang={lang} isDark={theme === 'dark'} />
          <ChloroplastPhotosynthesisLab lang={lang} isDark={theme === 'dark'} />
        </div>
      )}
      {section === 'genetics' && <CellDivisionLab lang={lang} isDark={theme === 'dark'} />}
      {section === 'ecology' && (
        <div className="space-y-4 sm:space-y-5">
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
        <div className="space-y-4 sm:space-y-5">
          <div className="bio-card relative overflow-hidden rounded-[2.1rem] sm:rounded-[2.6rem] p-5 sm:p-7 space-y-5">
            <div className="bio-orb -top-24 -end-20 h-56 w-56 bg-blue-500/15" aria-hidden="true" />
            <div className="relative flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="bio-chip">{activeTopic.subbranch}</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold bio-text-gradient tracking-tight mt-2">
                  {loc(activeTopic.title)}
                </h2>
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

            <p className="relative text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">{loc(activeTopic.summary)}</p>

            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
              {activeTopic.keyPrinciples.map((p, idx) => (
                <div
                  key={idx}
                  className="rounded-[1.4rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] p-3.5 text-sm text-slate-700 dark:text-slate-200 flex items-start gap-2.5"
                >
                  <span className="w-7 h-7 shrink-0 rounded-full bg-gradient-to-br from-blue-600/15 to-cyan-500/15 ring-1 ring-blue-500/15 grid place-items-center font-mono text-[10px] font-bold text-blue-700 dark:text-blue-300">
                    0{idx + 1}
                  </span>
                  <span className="leading-relaxed">{loc(p)}</span>
                </div>
              ))}
            </div>

            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {activeTopic.keyMetrics.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-[1.4rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] p-3.5 flex items-center justify-between gap-3"
                >
                  <span className="text-xs text-slate-500 dark:text-slate-400">{loc(m.label)}</span>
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
