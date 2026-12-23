import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpDown,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Loader2,
  Search,
  ShieldAlert,
  Table2,
} from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { VIRUSES } from '../data/viruses';
import { pickLocalized } from '../i18n/translations';
import type { VirusEntry } from '../types/bioverse';
import { buildSpecimenPlate } from '../utils/speciesImage';
import { fetchNcbiTaxonomy } from '../utils/taxonomyClient';
import { BiologicalAnimationStage } from './BiologicalAnimationStage';
import { SectionLogo } from './SectionLogo';
import { DetailActionBar } from './DetailActionBar';
import { SourcesPanel } from './SourcesPanel';

type GenomeFilter = 'all' | VirusEntry['genomeType'];
type EnvelopeFilter = 'all' | 'enveloped' | 'non-enveloped';
type HostFilter = 'all' | 'bacteria' | 'plant' | 'animal' | 'human';
type SortKey = 'popular' | 'az' | 'za';

const PAGE_SIZE = 24;

const GENOME_FILTERS: Array<{ id: GenomeFilter; label: string; group: string }> = [
  { id: 'all', label: 'All', group: 'I–VII' },
  { id: 'dsDNA', label: 'dsDNA', group: 'I' },
  { id: 'ssDNA', label: 'ssDNA', group: 'II' },
  { id: 'dsRNA', label: 'dsRNA', group: 'III' },
  { id: '+ssRNA', label: '+ssRNA', group: 'IV' },
  { id: '-ssRNA', label: '-ssRNA', group: 'V' },
  { id: 'ssRNA-RT', label: 'ssRNA-RT', group: 'VI' },
  { id: 'dsDNA-RT', label: 'dsDNA-RT', group: 'VII' },
];

export const VirusesPage: React.FC = () => {
  const { selectedId, navigate, lang, theme, settings, t, loc } = useBioverse();
  const [genomeFilter, setGenomeFilter] = useState<GenomeFilter>('all');
  const [envelopeFilter, setEnvelopeFilter] = useState<EnvelopeFilter>('all');
  const [hostFilter, setHostFilter] = useState<HostFilter>('all');
  const [sortBy, setSortBy] = useState<SortKey>('popular');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [showBaltimoreRef, setShowBaltimoreRef] = useState(false);

  const [ncbiState, setNcbiState] = useState<{
    loading: boolean;
    taxId?: string | null;
    scientificName?: string | null;
    division?: string | null;
    ncbiUrl?: string;
    error?: string;
  }>({ loading: false });

  const activeVirus: VirusEntry | null = useMemo(() => {
    if (!selectedId) return null;
    return VIRUSES.find((v) => v.id === selectedId) ?? null;
  }, [selectedId]);

  useEffect(() => {
    setNcbiState({ loading: false });
  }, [activeVirus?.id]);

  useEffect(() => {
    setPage(1);
  }, [genomeFilter, envelopeFilter, hostFilter, sortBy, query]);

  const genomeCounts = useMemo(() => {
    const counts: Record<GenomeFilter, number> = {
      all: VIRUSES.length,
      dsDNA: 0,
      ssDNA: 0,
      dsRNA: 0,
      '+ssRNA': 0,
      '-ssRNA': 0,
      'ssRNA-RT': 0,
      'dsDNA-RT': 0,
    };
    for (const v of VIRUSES) {
      counts[v.genomeType] = (counts[v.genomeType] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = VIRUSES.filter((v) => {
      if (genomeFilter !== 'all' && v.genomeType !== genomeFilter) return false;
      if (envelopeFilter === 'enveloped' && !v.enveloped) return false;
      if (envelopeFilter === 'non-enveloped' && v.enveloped) return false;
      if (hostFilter !== 'all' && !v.hostRange.includes(hostFilter)) return false;
      if (q) {
        const hay = [
          v.scientificName,
          pickLocalized(v.commonName, lang, undefined, undefined, false),
          v.commonName.en,
          v.commonName.tr,
          v.taxonomy.family,
          v.taxonomy.genus,
          v.baltimoreGroup,
          ...v.knownHosts,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sortBy === 'az') return a.scientificName.localeCompare(b.scientificName);
      if (sortBy === 'za') return b.scientificName.localeCompare(a.scientificName);
      return (a.popularityRank ?? 5) - (b.popularityRank ?? 5) || a.scientificName.localeCompare(b.scientificName);
    });
    return sorted;
  }, [genomeFilter, envelopeFilter, hostFilter, sortBy, query, loc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedViruses = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  const verifyVirusNcbi = async (virus: VirusEntry) => {
    // Önceki sonucu koru; yeniden doğrularken sonuç paneli kaybolup geri gelmesin.
    setNcbiState((prev) => ({ ...prev, loading: true, error: undefined }));
    const cleanName = (value: string) => value.replace(/\([^)]*\)/g, '').trim();
    const candidates = [
      virus.ncbiQuery,
      virus.scientificName,
      virus.commonName.en,
      cleanName(virus.commonName.en),
      cleanName(virus.commonName.tr),
    ].filter((q): q is string => Boolean(q && q.trim()));
    const queries = [...new Set(candidates)];
    try {
      let data: { taxId?: string | null; scientificName?: string | null; division?: string | null; ncbiUrl?: string } | null = null;
      for (const query of queries) {
        const json = await fetchNcbiTaxonomy(query);
        if (json.taxId) {
          data = json;
          break;
        }
      }
      if (!data) {
        setNcbiState((prev) => ({
          ...prev,
          loading: false,
          taxId: null,
          scientificName: null,
          division: null,
          ncbiUrl: undefined,
          error: loc({
            tr: 'NCBI taksonomi veritabanında bu virüs için eşleşme bulunamadı.',
            en: 'No matching record was found in the NCBI Taxonomy database.',
          }),
        }));
        return;
      }
      setNcbiState({
        loading: false,
        taxId: data.taxId ?? null,
        scientificName: data.scientificName ?? null,
        division: data.division ?? null,
        ncbiUrl: data.ncbiUrl,
      });
    } catch {
      setNcbiState((prev) => ({
        ...prev,
        loading: false,
        error: loc({ tr: 'Doğrulama servisine ulaşılamadı.', en: 'Verification service unreachable.' }),
      }));
    }
  };

  const envelopedLabel = loc({ tr: 'Zarflı', en: 'Enveloped'});
  const nonEnvelopedLabel = loc({ tr: 'Zarfsız', en: 'Non-enveloped'});

  if (activeVirus) {
    return (
      <div className="space-y-6 pb-16">
        <button
          type="button"
          onClick={() => navigate('viruses', null)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.06] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-purple-500/60 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
          {t('common.back')}
        </button>

        <div className="bio-card rounded-[2rem] sm:rounded-[2.4rem] overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {activeVirus.image ? (
              <div className="md:col-span-5 bg-slate-950">
                <img
                  src={activeVirus.image}
                  alt={activeVirus.scientificName}
                  onError={(e) => {
                    const el = e.currentTarget;
                    el.onerror = null;
                    el.src = buildSpecimenPlate('virus', activeVirus.id, activeVirus.scientificName);
                  }}
                  className="w-full h-full min-h-[220px] max-h-[300px] object-cover"
                />
              </div>
            ) : (
              <div className="md:col-span-4 bg-gradient-to-br from-purple-950 via-slate-950 to-indigo-950 p-6 flex flex-col justify-between text-white">
                <span className="text-[11px] font-mono uppercase text-purple-300">{activeVirus.baltimoreGroup}</span>
                <div>
                  <div className="text-3xl font-mono font-bold text-purple-200">{activeVirus.genomeType}</div>
                  <div className="text-xs font-mono text-slate-300 mt-1">
                    {activeVirus.sizeNm} · {activeVirus.enveloped ? envelopedLabel : nonEnvelopedLabel}
                  </div>
                </div>
              </div>
            )}
            <div className={`${activeVirus.image ? 'md:col-span-7' : 'md:col-span-8'} p-6 space-y-4`}>
              <div>
                <div className="text-xs font-mono text-purple-600 dark:text-purple-400">
                  {activeVirus.baltimoreGroup} · {activeVirus.genomeType} · {activeVirus.sizeNm} ·{' '}
                  {activeVirus.enveloped ? envelopedLabel : nonEnvelopedLabel}
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                  {loc(activeVirus.commonName)}
                </h1>
                <p className="text-sm italic text-slate-500 dark:text-slate-400">{activeVirus.scientificName}</p>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{loc(activeVirus.summary)}</p>
              <DetailActionBar
                item={{
                  id: activeVirus.id,
                  entityType: 'virus',
                  title: loc(activeVirus.commonName),
                  scientificName: activeVirus.scientificName,
                }}
                shareHash={`#viruses/${activeVirus.id}`}
              />
            </div>
          </div>
        </div>

        {/* Living Status Scientific Debate Banner */}
        <div className="rounded-[1.8rem] sm:rounded-[2.2rem] border border-purple-500/20 dark:border-purple-400/20 bg-purple-500/[0.06] dark:bg-purple-500/[0.08] p-5 sm:p-6">
          <h2 className="text-sm font-bold text-purple-900 dark:text-purple-200 flex items-center gap-2 mb-1.5">
            <ShieldAlert className="w-4 h-4" />
            {t('viruses.livingDebate')}
          </h2>
          <p className="text-sm text-purple-950/85 dark:text-purple-100/90 leading-relaxed">
            {loc(activeVirus.livingStatusDebate)}
          </p>
        </div>

        {/* ICTV Taxonomy + Capsid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { k: loc({ tr: 'ICTV Âlemi', en: 'ICTV Realm'}), v: activeVirus.taxonomy.realm },
            { k: loc({ tr: 'Familya', en: 'Family'}), v: activeVirus.taxonomy.family },
            { k: loc({ tr: 'Cins', en: 'Genus'}), v: activeVirus.taxonomy.genus },
            { k: loc({ tr: 'Kapsit Simetrisi', en: 'Capsid Symmetry'}), v: loc(activeVirus.capsidSymmetry) },
          ].map((x) => (
            <div key={x.k} className="rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] p-3.5">
              <div className="text-[11px] font-mono text-slate-500">{x.k}</div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">{x.v}</div>
            </div>
          ))}
        </div>

        {/* Live NCBI Virology Verification */}
        <div className="bio-card rounded-[2rem] sm:rounded-[2.4rem] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {loc({ tr: 'Canlı NCBI Viroloji Taksonomi Doğrulaması', en: 'Live NCBI Virology Taxonomy Lookup' })}
            </span>
            <button
              type="button"
              onClick={() => verifyVirusNcbi(activeVirus)}
              disabled={ncbiState.loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bio-cta text-white text-xs font-semibold disabled:opacity-60"
            >
              {ncbiState.loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {loc({ tr: 'NCBI’da Doğrula', en: 'Verify on NCBI' })}
            </button>
          </div>
          {ncbiState.error && <p className="text-xs text-rose-500">{ncbiState.error}</p>}
          {ncbiState.taxId && (
            <div className="rounded-[1.3rem] bg-white/50 dark:bg-white/[0.04] border border-slate-900/[0.06] dark:border-white/10 p-3 text-xs flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono font-bold text-purple-600 dark:text-purple-400">TaxID {ncbiState.taxId}</span>{' '}
                · {ncbiState.scientificName} ({ncbiState.division || 'Viruses'})
              </div>
              {ncbiState.ncbiUrl && (
                <a
                  href={ncbiState.ncbiUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-purple-600 dark:text-purple-400 font-semibold hover:underline"
                >
                  NCBI <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Replication Cycle Animation */}
        <BiologicalAnimationStage
          animationType={activeVirus.animationType}
          title={`${loc(activeVirus.commonName)} — ${t('viruses.replication')}`}
          lang={lang}
          autoPlay={settings.autoPlayAnimations}
          isDark={theme === 'dark'}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: t('viruses.structure'), body: loc(activeVirus.structureDetails) },
            { title: t('viruses.transmission'), body: loc(activeVirus.transmission) },
            { title: t('viruses.entry'), body: loc(activeVirus.entryMechanism) },
            { title: t('viruses.replication'), body: loc(activeVirus.replicationCycle) },
            { title: t('organisms.ecology'), body: loc(activeVirus.ecologicalRole) },
            { title: t('viruses.researchHistory'), body: loc(activeVirus.researchHistory) },
          ].map((b) => (
            <article key={b.title} className="bio-card rounded-[2rem] sm:rounded-[2.4rem] p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">{b.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{b.body}</p>
            </article>
          ))}
        </div>

        <SourcesPanel sources={activeVirus.sources} />
      </div>
    );
  }

  return (
    <div className="space-y-5 sm:space-y-6 pb-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="bio-card relative overflow-hidden lg:col-span-8 rounded-[2.4rem] sm:rounded-[3rem] px-5 sm:px-8 lg:px-10 py-7 sm:py-9 flex flex-col justify-center">
          <div className="bio-orb -top-24 -end-16 h-72 w-72 bg-purple-500/20" aria-hidden="true" />
          <div className="bio-orb -bottom-28 -start-16 h-72 w-72 bg-indigo-500/15" aria-hidden="true" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <SectionLogo section="viruses" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
              <span className="bio-chip">
                <ShieldAlert className="w-3 h-3" />
                {loc({ tr: 'Viroloji atlası', en: 'Virology atlas' })}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold bio-text-gradient tracking-tight leading-[1.06]">
              {t('viruses.title')}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 max-w-2xl leading-relaxed">
              {t('viruses.subtitle')}
            </p>
          </div>
        </div>

        <div className="bio-card relative overflow-hidden lg:col-span-4 rounded-[2.4rem] sm:rounded-[3rem] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <span className="w-12 h-12 shrink-0 rounded-full bio-cta text-white grid place-items-center">
              <ShieldAlert className="w-5 h-5" />
            </span>
            <span className="bio-chip tabular-nums">
              {VIRUSES.length} ICTV · 7 {loc({ tr: 'Grup', en: 'Groups' })}
            </span>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {loc({ tr: 'Filtrelenen sonuç', en: 'Filtered results' })}
            </div>
            <div className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white tabular-nums">
              {filtered.length} / {VIRUSES.length}
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {loc({ tr: 'Baltimore sınıflandırması ve konakçı aralığına göre süz', en: 'Filter by Baltimore class and host range' })}
            </p>
          </div>
        </div>
      </section>

      {/* Collapsible Baltimore Classification Matrix */}
      <div className="bio-card rounded-[2rem] sm:rounded-[2.4rem] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowBaltimoreRef((v) => !v)}
          className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition"
        >
          <span className="inline-flex items-center gap-2">
            <Table2 className="w-4 h-4 text-purple-600" />
            {loc({
              tr: 'Baltimore Viral Genom Sınıflandırması (Grup I – VII)',
              en: 'Baltimore Classification Reference Table (Groups I – VII)',
            })}
          </span>
          <ChevronDown className={`w-4 h-4 transition-transform ${showBaltimoreRef ? 'rotate-180' : ''}`} />
        </button>
        {showBaltimoreRef && (
          <div className="border-t border-slate-200 dark:border-slate-800 overflow-x-auto p-3">
            <table className="w-full text-xs text-start border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                  <th className="py-2 px-3 text-start">{loc({ tr: 'Grup', en: 'Group' })}</th>
                  <th className="py-2 px-3 text-start">{loc({ tr: 'Genom Tipi', en: 'Nucleic Acid' })}</th>
                  <th className="py-2 px-3 text-start">{loc({ tr: 'mRNA Sentez Mekanizması', en: 'mRNA Synthesis Pathway' })}</th>
                  <th className="py-2 px-3 text-start">{loc({ tr: 'Örnek Familyalar', en: 'Representative Taxa' })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-200">
                <tr><td className="py-2 px-3 font-mono">I</td><td className="py-2 px-3 font-mono text-purple-600 dark:text-purple-400">dsDNA</td><td className="py-2 px-3">{loc({ tr: 'dsDNA → mRNA (Konakçı veya viral RNA Pol II)', en: 'dsDNA → mRNA (Host or Viral RNA Pol II)' })}</td><td className="py-2 px-3">Adenoviridae, Herpesviridae, Straboviridae</td></tr>
                <tr><td className="py-2 px-3 font-mono">II</td><td className="py-2 px-3 font-mono text-purple-600 dark:text-purple-400">ssDNA</td><td className="py-2 px-3">{loc({ tr: 'ssDNA → dsDNA ara ürünü → mRNA', en: 'ssDNA → dsDNA intermediate → mRNA' })}</td><td className="py-2 px-3">Parvoviridae, Geminiviridae, Microviridae</td></tr>
                <tr><td className="py-2 px-3 font-mono">III</td><td className="py-2 px-3 font-mono text-purple-600 dark:text-purple-400">dsRNA</td><td className="py-2 px-3">{loc({ tr: 'dsRNA → mRNA (Virion içi RdRp)', en: 'dsRNA → mRNA (Virion-packaged RdRp)' })}</td><td className="py-2 px-3">Reoviridae, Sedoreoviridae (Rotavirus)</td></tr>
                <tr><td className="py-2 px-3 font-mono">IV</td><td className="py-2 px-3 font-mono text-purple-600 dark:text-purple-400">+ssRNA</td><td className="py-2 px-3">{loc({ tr: '+ssRNA doğrudan mRNA görevi görür; RdRp -ssRNA kopyalar', en: '+ssRNA acts directly as mRNA; RdRp copies -ssRNA' })}</td><td className="py-2 px-3">Coronaviridae, Flaviviridae, Picornaviridae</td></tr>
                <tr><td className="py-2 px-3 font-mono">V</td><td className="py-2 px-3 font-mono text-purple-600 dark:text-purple-400">-ssRNA</td><td className="py-2 px-3">{loc({ tr: '-ssRNA → virion RdRp ile +mRNA sentezi', en: '-ssRNA → +mRNA via virion-carried RdRp' })}</td><td className="py-2 px-3">Orthomyxoviridae, Filoviridae, Rhabdoviridae</td></tr>
                <tr><td className="py-2 px-3 font-mono">VI</td><td className="py-2 px-3 font-mono text-purple-600 dark:text-purple-400">ssRNA-RT</td><td className="py-2 px-3">{loc({ tr: 'ssRNA → cDNA (Ters Transkriptaz) → dsDNA → mRNA', en: 'ssRNA → cDNA (Reverse Transcriptase) → dsDNA → mRNA' })}</td><td className="py-2 px-3">Retroviridae (HIV-1, HTLV-1)</td></tr>
                <tr><td className="py-2 px-3 font-mono">VII</td><td className="py-2 px-3 font-mono text-purple-600 dark:text-purple-400">dsDNA-RT</td><td className="py-2 px-3">{loc({ tr: 'Boşluklu dsDNA → pgRNA → Ters Transkripsiyon', en: 'Gapped dsDNA → pgRNA → Reverse Transcription' })}</td><td className="py-2 px-3">Hepadnaviridae (HBV), Caulimoviridae</td></tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Baltimore Genome Filter Dock */}
      <div className="bio-card rounded-[2.2rem] sm:rounded-[3rem] p-2 sm:p-2.5 flex flex-wrap items-center gap-1.5">
        {GENOME_FILTERS.map((gf) => {
          const active = genomeFilter === gf.id;
          return (
            <button
              key={gf.id}
              type="button"
              onClick={() => setGenomeFilter(gf.id)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition inline-flex items-center gap-1.5 ${
                active
                  ? 'bio-cta text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-blue-500/[0.08] dark:hover:bg-white/[0.07]'
              }`}
            >
              <span>{gf.id === 'all' ? t('common.all') : gf.label}</span>
              <span className={`text-[10px] font-mono tabular-nums ${active ? 'text-white/80' : 'text-slate-400'}`}>
                {genomeCounts[gf.id] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search + Envelope + Host + Sort Toolbar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={loc({ tr: 'Virüs, familya veya konakçı ara...', en: 'Search virus, family, or host...' })}
            className="w-full ps-10 pe-4 py-2.5 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.06] text-xs text-slate-900 dark:text-white"
          />
        </div>
        <div className="md:col-span-2">
          <select
            value={envelopeFilter}
            onChange={(e) => setEnvelopeFilter(e.target.value as EnvelopeFilter)}
            className="w-full px-3 py-2 rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] text-xs text-slate-700 dark:text-slate-200"
          >
            <option value="all">{loc({ tr: 'Zarf: Tümü', en: 'Envelope: All' })}</option>
            <option value="enveloped">{envelopedLabel}</option>
            <option value="non-enveloped">{nonEnvelopedLabel}</option>
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={hostFilter}
            onChange={(e) => setHostFilter(e.target.value as HostFilter)}
            className="w-full px-3 py-2 rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] text-xs text-slate-700 dark:text-slate-200"
          >
            <option value="all">{loc({ tr: 'Konakçı: Tümü', en: 'Host Range: All' })}</option>
            <option value="human">{loc({ tr: 'İnsan', en: 'Human' })}</option>
            <option value="animal">{loc({ tr: 'Hayvan', en: 'Animal' })}</option>
            <option value="bacteria">{loc({ tr: 'Bakteri (Fajlar)', en: 'Bacteria (Phages)' })}</option>
            <option value="plant">{loc({ tr: 'Bitki', en: 'Plant' })}</option>
          </select>
        </div>
        <div className="md:col-span-2 flex items-center gap-1.5">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="w-full px-2.5 py-2 rounded-[1.3rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] text-xs text-slate-700 dark:text-slate-200"
          >
            <option value="popular">{loc({ tr: 'Öne Çıkan', en: 'Prominence' })}</option>
            <option value="az">A → Z</option>
            <option value="za">Z → A</option>
          </select>
        </div>
      </div>

      {/* Live Result Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span className="font-mono tabular-nums">
          {filtered.length} / {VIRUSES.length} {loc({ tr: 'virüs listeleniyor', en: 'viruses matched' })}
        </span>
        <span className="font-mono tabular-nums">
          {loc({ tr: 'Sayfa', en: 'Page' })} {safePage} / {totalPages}
        </span>
      </div>

      {/* Responsive 1-4 Column Virus Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {paginatedViruses.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => navigate('viruses', v.id)}
            className="text-start bio-card bio-lift overflow-hidden rounded-[2rem] flex flex-col justify-between"
          >
            {v.image ? (
              <img
                src={v.image}
                alt={v.scientificName}
                onError={(e) => {
                  const el = e.currentTarget;
                  el.onerror = null;
                  el.src = buildSpecimenPlate('virus', v.id, v.scientificName);
                }}
                className="w-full h-36 object-cover"
              />
            ) : (
              <div className="w-full h-24 bg-gradient-to-br from-purple-950/90 via-slate-900 to-indigo-950/90 px-4 py-3 flex items-end justify-between text-white">
                <span className="text-lg font-mono font-bold text-purple-300">{v.genomeType}</span>
                <span className="text-[10px] font-mono text-slate-300">
                  {v.enveloped ? envelopedLabel : nonEnvelopedLabel}
                </span>
              </div>
            )}
            <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-mono text-purple-600 dark:text-purple-400 truncate">
                  {v.genomeType} · {v.sizeNm} · {v.taxonomy.family}
                </div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white mt-0.5 line-clamp-1">
                  {loc(v.commonName)}
                </h2>
                <div className="text-[11px] italic text-slate-500 truncate">{v.scientificName}</div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed pt-1">
                {loc(v.summary)}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.06] text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            {t('common.previous')}
          </button>
          <span className="px-3 py-1.5 text-xs font-mono text-slate-600 dark:text-slate-300 tabular-nums">
            {safePage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/70 dark:bg-white/[0.06] text-xs font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40"
          >
            {t('common.next')}
            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>
      )}
    </div>
  );
};
