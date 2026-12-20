import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Brain,
  Bug,
  Dna,
  FlaskConical,
  HeartPulse,
  Layers,
  Leaf,
  Microscope,
  Search,
  Sprout,
  TreeDeciduous,
  UserRound,
  X,
} from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import {
  SCIENTISTS,
  SCIENTIST_FIELDS,
  type ScientistEntry,
  type ScientistFieldId,
} from '../data/scientists';

const AVATAR_GRADIENTS = [
  'from-emerald-500 to-teal-700',
  'from-sky-500 to-blue-700',
  'from-violet-500 to-indigo-700',
  'from-amber-500 to-orange-700',
  'from-rose-500 to-red-700',
  'from-cyan-500 to-sky-700',
];

function avatarGradient(id: string): string {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATAR_GRADIENTS[hash % AVATAR_GRADIENTS.length];
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

const FIELD_ICONS: Record<ScientistFieldId, React.ReactNode> = {
  evolution: <TreeDeciduous className="w-4 h-4" />,
  genetics: <Dna className="w-4 h-4" />,
  microbiology: <Bug className="w-4 h-4" />,
  cell: <Microscope className="w-4 h-4" />,
  physiology: <HeartPulse className="w-4 h-4" />,
  biochemistry: <FlaskConical className="w-4 h-4" />,
  ecology: <Leaf className="w-4 h-4" />,
  botany: <Sprout className="w-4 h-4" />,
  neuroscience: <Brain className="w-4 h-4" />,
};

const FIELD_BLURBS: Record<ScientistFieldId, { tr: string; en: string }> = {
  evolution: { tr: 'Doğal seçilim, türlerin kökeni', en: 'Natural selection, origin of species' },
  genetics: { tr: 'Kalıtım, DNA ve genler', en: 'Heredity, DNA and genes' },
  microbiology: { tr: 'Bakteriler, virüsler, bağışıklık', en: 'Bacteria, viruses, immunity' },
  cell: { tr: 'Hücre yapısı ve mikroskop', en: 'Cell structure and microscopes' },
  physiology: { tr: 'Vücut sistemleri ve tıp', en: 'Body systems and medicine' },
  biochemistry: { tr: 'Moleküller ve yaşam kimyası', en: 'Molecules and chemistry of life' },
  ecology: { tr: 'Ekosistemler ve çevre', en: 'Ecosystems and environment' },
  botany: { tr: 'Bitkiler, mantarlar, sınıflandırma', en: 'Plants, fungi, classification' },
  neuroscience: { tr: 'Beyin ve davranış', en: 'Brain and behavior' },
};

const ScientistCard: React.FC<{ scientist: ScientistEntry; onOpen: () => void }> = ({ scientist, onOpen }) => {
  const { loc } = useBioverse();
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group text-start rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-emerald-500/60 hover:shadow-lg transition flex flex-col gap-3"
    >
      <div className="flex items-center gap-3">
        <span className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${avatarGradient(scientist.id)} text-white font-black text-sm grid place-items-center shrink-0`}>
          {initials(scientist.name)}
        </span>
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">{scientist.name}</h3>
          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{scientist.years}</div>
        </div>
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
        {loc(scientist.field)}
      </p>
      <span className="mt-auto inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
        {loc({ tr: 'Profili Aç', en: 'Open Profile' })}
        <BookOpen className="w-3.5 h-3.5" />
      </span>
    </button>
  );
};

type FieldFilter = 'all' | ScientistFieldId;

export const ScientistsPage: React.FC = () => {
  const { loc, selectedId: routeSelectedId } = useBioverse();
  const [query, setQuery] = useState('');
  const [fieldFilter, setFieldFilter] = useState<FieldFilter>('all');
  const [selectedId, setSelectedId] = useState<string | null>(routeSelectedId);

  useEffect(() => {
    if (routeSelectedId) setSelectedId(routeSelectedId);
  }, [routeSelectedId]);

  useEffect(() => {
    if (!selectedId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedId]);

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = SCIENTISTS.filter((s) => {
      if (fieldFilter !== 'all' && s.fieldGroup !== fieldFilter) return false;
      if (!q) return true;
      return [s.name, s.years, s.field.tr, s.field.en, s.bio.tr, s.bio.en]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
    return SCIENTIST_FIELDS.map((field) => ({
      field,
      items: matches.filter((s) => s.fieldGroup === field.id),
    })).filter((group) => group.items.length > 0);
  }, [query, fieldFilter]);

  const visibleCount = grouped.reduce((sum, group) => sum + group.items.length, 0);
  const active = SCIENTISTS.find((s) => s.id === selectedId) ?? null;

  const sidebarItemClass = (selected: boolean) =>
    `group flex items-center gap-2.5 text-start rounded-lg px-3 py-2.5 transition-colors shrink-0 xl:shrink ${
      selected
        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
    }`;

  return (
    <div className="space-y-5 pb-16">
      <header className="relative overflow-hidden rounded-[2rem] bio-panel-strong p-6 sm:p-8">
        <div className="absolute -top-24 -end-16 w-72 h-72 rounded-full bg-emerald-400/15 blur-[90px]" aria-hidden="true" />
        <div className="relative">
          <span className="bio-chip">
            {loc({ tr: 'Bilim tarihi ve insanları', en: 'History & people of science' })}
          </span>
          <h1 className="mt-2.5 text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {loc({ tr: 'Bilim İnsanları', en: 'Scientists' })}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {loc({
              tr: 'Keşifleri bugünkü biyolojiyi kuran bilim insanlarının yaşamı, çalışma alanları ve katkıları - ortak çalışmalar ve öncelik tartışmaları dahil.',
              en: 'The lives, fields, and contributions of scientists who built modern biology - including collaborations and priority debates.',
            })}
          </p>
          <p className="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            {loc({
              tr: `${SCIENTISTS.length} bilim insanı · ${SCIENTIST_FIELDS.length} alan`,
              en: `${SCIENTISTS.length} scientists · ${SCIENTIST_FIELDS.length} fields`,
            })}
          </p>
          <div className="relative mt-5 max-w-xl">
            <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={loc({ tr: 'Bilim insanı veya çalışma alanı ara…', en: 'Search a scientist or field…' })}
              className="w-full rounded-xl bg-white/70 dark:bg-white/5 border border-white/10 ps-10 pe-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <aside className="xl:col-span-3 min-w-0">
          <nav
            className="flex xl:flex-col gap-1.5 overflow-x-auto pb-1 xl:pb-0 xl:sticky xl:top-20 xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto bio-panel p-1.5"
            aria-label={loc({ tr: 'Bilim insanı alanları', en: 'Scientist fields' })}
          >
            <button
              type="button"
              onClick={() => setFieldFilter('all')}
              aria-current={fieldFilter === 'all' ? 'page' : undefined}
              className={sidebarItemClass(fieldFilter === 'all')}
            >
              <span className="shrink-0">
                <Layers className="w-4 h-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold leading-tight whitespace-nowrap xl:whitespace-normal xl:truncate">
                  {loc({ tr: 'Tüm Bilim İnsanları', en: 'All Scientists' })}
                </span>
                <span className="hidden xl:block text-[11px] opacity-75 truncate mt-0.5">
                  {loc({ tr: 'Bütün alanlardaki profiller', en: 'Profiles from every field' })}
                </span>
              </span>
              <span className="text-[11px] font-bold tabular-nums opacity-75 shrink-0">{SCIENTISTS.length}</span>
            </button>
            <div className="hidden xl:block h-px my-1 bg-slate-200 dark:bg-white/10" aria-hidden="true" />
            {SCIENTIST_FIELDS.map((field) => {
              const activeField = fieldFilter === field.id;
              const count = SCIENTISTS.filter((s) => s.fieldGroup === field.id).length;
              return (
                <button
                  key={field.id}
                  type="button"
                  onClick={() => setFieldFilter(field.id)}
                  aria-current={activeField ? 'page' : undefined}
                  className={sidebarItemClass(activeField)}
                >
                  <span className="shrink-0">{FIELD_ICONS[field.id]}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold leading-tight whitespace-nowrap xl:whitespace-normal xl:truncate">
                      {loc(field.label)}
                    </span>
                    <span className="hidden xl:block text-[11px] opacity-75 truncate mt-0.5">
                      {loc(FIELD_BLURBS[field.id])}
                    </span>
                  </span>
                  <span className="text-[11px] font-bold tabular-nums opacity-75 shrink-0">{count}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="xl:col-span-9 min-w-0 space-y-6">
          {grouped.map((group) => (
            <section key={group.field.id} className="space-y-3">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-2">
                <h2 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                  {loc(group.field.label)}
                </h2>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                  {group.items.length}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.items.map((scientist) => (
                  <ScientistCard key={scientist.id} scientist={scientist} onOpen={() => setSelectedId(scientist.id)} />
                ))}
              </div>
            </section>
          ))}

          {visibleCount === 0 && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
              {loc({ tr: 'Aramanla eşleşen bilim insanı bulunamadı.', en: 'No scientist matched your search.' })}
            </div>
          )}

          {active && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={active.name}
              onClick={() => setSelectedId(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4"
            >
              <section
                onClick={(event) => event.stopPropagation()}
                className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5 shadow-2xl"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${avatarGradient(active.id)} text-white font-black grid place-items-center shrink-0`}>
                      {initials(active.name)}
                    </span>
                    <div>
                      <h2 className="text-xl font-black text-slate-900 dark:text-white">{active.name}</h2>
                      <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {active.years} · {loc(active.country)}
                      </div>
                      <div className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                        {loc(SCIENTIST_FIELDS.find((f) => f.id === active.fieldGroup)?.label)} · {loc(active.field)}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    aria-label={loc({ tr: 'Kapat', en: 'Close' })}
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-sm">
                  <article className="lg:col-span-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1.5">
                      <UserRound className="w-3.5 h-3.5" /> {loc({ tr: 'Hayatı', en: 'Life' })}
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{loc(active.bio)}</p>
                  </article>
                  <article className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1.5">
                      <FlaskConical className="w-3.5 h-3.5" /> {loc({ tr: 'Önemli Keşifleri', en: 'Key Discoveries' })}
                    </h3>
                    <ul className="space-y-1.5">
                      {active.discoveries.map((d) => (
                        <li key={d.en} className="flex items-start gap-1.5 text-xs text-slate-700 dark:text-slate-300 leading-snug">
                          <span className="text-emerald-500 mt-0.5">✦</span>
                          <span>{loc(d)}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <article className="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5">
                      {loc({ tr: 'Biyolojiye Katkısı', en: 'Contribution to Biology' })}
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{loc(active.contribution)}</p>
                  </article>
                  <article className="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-1.5">
                      {loc({ tr: 'Bilim Tarihindeki Etkisi', en: 'Legacy' })}
                    </h3>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{loc(active.legacy)}</p>
                  </article>
                </div>
              </section>
            </div>
          )}

          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {loc({
              tr: 'Kaynaklar: Encyclopaedia Britannica, Smithsonian Institution, NCBI/PubMed derlemeleri ve üniversite arşivleri. Katkılar birden fazla araştırmacıya aitse metinde birlikte anılır.',
              en: 'Sources: Encyclopaedia Britannica, Smithsonian Institution, NCBI/PubMed reviews, and university archives. Shared contributions are credited together.',
            })}
          </p>
        </div>
      </div>
    </div>
  );
};
