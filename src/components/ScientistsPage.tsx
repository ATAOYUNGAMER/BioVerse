import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Brain,
  Bug,
  ChevronDown,
  Dna,
  FlaskConical,
  HeartPulse,
  Layers,
  Leaf,
  Microscope,
  Search,
  Sprout,
  TreeDeciduous,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBioverse } from '../context/BioverseContext';
import { SectionLogo } from './SectionLogo';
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

const ScientistCard: React.FC<{
  scientist: ScientistEntry;
  expanded: boolean;
  onToggle: () => void;
}> = ({ scientist, expanded, onToggle }) => {
  const { loc } = useBioverse();
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      data-scientist-id={scientist.id}
      className={`group text-start bio-card bio-lift rounded-[1.8rem] sm:rounded-[2rem] p-4 sm:p-5 flex flex-col gap-2.5 sm:gap-3 ${
        expanded
          ? 'ring-2 ring-emerald-500/45 sm:col-span-2 lg:col-span-3'
          : ''
      }`}
    >
      <div className="flex items-center gap-3">
        <span className={`w-12 h-12 rounded-[1.1rem] bg-gradient-to-br ${avatarGradient(scientist.id)} text-white font-black text-sm grid place-items-center shrink-0`}>
          {initials(scientist.name)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">{scientist.name}</h3>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{scientist.years}</span>
          </div>
          <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 truncate">
            {loc(scientist.field)}
          </div>
        </div>
      </div>
      <p className={`text-xs text-slate-600 dark:text-slate-300 leading-relaxed ${expanded ? '' : 'line-clamp-3'}`}>
        {expanded ? loc(scientist.bio) : loc(scientist.field)}
      </p>
      <span className="mt-auto inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
        {expanded ? loc({ tr: 'Kapat', en: 'Close' }) : loc({ tr: 'Profili Aç', en: 'Open Profile' })}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </span>
    </button>
  );
};

type FieldFilter = 'all' | ScientistFieldId;

/** Bilim İnsanları sayfasının telefona özel alan seçici Dinamik Ada'sı (mor tema). */
const FieldIsland: React.FC<{ active: FieldFilter; onSelect: (id: FieldFilter) => void }> = ({ active, onSelect }) => {
  const { loc } = useBioverse();
  const [open, setOpen] = useState(false);
  const activeField = active === 'all' ? null : SCIENTIST_FIELDS.find((f) => f.id === active) ?? null;
  const activeLabel = activeField
    ? loc(activeField.label)
    : loc({ tr: 'Tüm Bilim İnsanları', en: 'All Scientists' });
  const activeCount = activeField
    ? SCIENTISTS.filter((s) => s.fieldGroup === activeField.id).length
    : SCIENTISTS.length;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const choose = (id: FieldFilter) => {
    onSelect(id);
    setOpen(false);
  };

  return (
    <div className="sm:hidden">
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={loc({ tr: 'Alan seçici', en: 'Field selector' })}
          className="relative inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-950 via-slate-950 to-indigo-950 text-white px-3 py-1.5 border border-violet-400/25 ring-1 ring-inset ring-white/10 shadow-[0_10px_28px_rgba(76,29,149,0.4)] active:scale-95 touch-manipulation select-none transition-transform duration-100 max-w-[250px]"
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute -inset-0.5 rounded-full bg-violet-400/35" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-300" />
          </span>
          <FlaskConical className="w-4 h-4 text-violet-300 shrink-0" />
          <span className="text-[11px] font-semibold tracking-tight truncate">{activeLabel}</span>
          <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[9px] font-bold text-violet-200 shrink-0">
            {activeCount}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 shrink-0 text-slate-400 transition-transform duration-200 ${
              open ? 'rotate-180 text-violet-300' : ''
            }`}
          />
        </button>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div className="fixed inset-0 z-50 flex items-start justify-center pt-2.5 px-4">
                <motion.button
                  type="button"
                  aria-label={loc({ tr: 'Menüyü kapat', en: 'Close menu' })}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.12 }}
                  className="fixed inset-0 bg-slate-950/65 touch-manipulation"
                />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={loc({ tr: 'Bilim insanı alanları', en: 'Scientist fields' })}
                  initial={{ opacity: 0, scale: 0.96, y: -8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -6 }}
                  transition={{ duration: 0.14, ease: 'easeOut' }}
                  className="relative z-10 w-full max-w-sm rounded-[26px] bg-slate-950 text-white border border-white/15 shadow-[0_24px_60px_rgba(2,6,23,0.7)] p-3.5 space-y-3 max-h-[70vh] overflow-y-auto overscroll-contain"
                >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="h-2.5 w-2.5 rounded-full bg-violet-400 shrink-0" />
                  <span className="text-[11px] font-bold tracking-wider uppercase text-slate-300 truncate">
                    {loc({ tr: 'Bilim İnsanları · Alan Seç', en: 'Scientists · Pick a Field' })}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={loc({ tr: 'Kapat', en: 'Close' })}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 shrink-0 transition"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => choose('all')}
                  className={`col-span-2 flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[11px] font-semibold transition ${
                    active === 'all'
                      ? 'bg-violet-500/20 border-violet-400/60 text-white'
                      : 'bg-white/[0.06] border-white/10 text-slate-200 hover:bg-white/12'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Layers className="w-4 h-4 shrink-0 text-violet-300" />
                    <span className="truncate">{loc({ tr: 'Tüm Bilim İnsanları', en: 'All Scientists' })}</span>
                  </span>
                  <span className="text-[10px] font-bold text-violet-200 shrink-0">{SCIENTISTS.length}</span>
                </button>
                {SCIENTIST_FIELDS.map((field) => {
                  const isActive = active === field.id;
                  const count = SCIENTISTS.filter((s) => s.fieldGroup === field.id).length;
                  return (
                    <button
                      key={field.id}
                      type="button"
                      onClick={() => choose(field.id)}
                      className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-[11px] font-semibold text-start transition ${
                        isActive
                          ? 'bg-violet-500/20 border-violet-400/60 text-white'
                          : 'bg-white/[0.06] border-white/10 text-slate-200 hover:bg-white/12'
                      }`}
                    >
                      <span className="shrink-0 text-violet-300">{FIELD_ICONS[field.id]}</span>
                      <span className="min-w-0 flex-1 truncate">{loc(field.label)}</span>
                      <span className="text-[10px] font-bold text-slate-400 shrink-0">{count}</span>
                    </button>
                  );
                })}
              </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
};

export const ScientistsPage: React.FC = () => {
  const { loc, selectedId: routeSelectedId } = useBioverse();
  const [query, setQuery] = useState('');
  const [fieldFilter, setFieldFilter] = useState<FieldFilter>('all');
  const [selectedId, setSelectedId] = useState<string | null>(routeSelectedId);

  useEffect(() => {
    if (!routeSelectedId) return;
    setSelectedId(routeSelectedId);
    // Farklı bir sayfadan gelindiğinde kart filtrelenmiş olmasın.
    setFieldFilter('all');
    setQuery('');
    const timer = window.setTimeout(() => {
      document
        .querySelector(`[data-scientist-id="${routeSelectedId}"]`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 150);
    return () => window.clearTimeout(timer);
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

  const sidebarItemClass = (selected: boolean) =>
    `group flex items-center gap-2.5 text-start rounded-[1.1rem] px-3 py-2.5 transition-all shrink-0 xl:shrink ${
      selected
        ? 'bio-cta text-white'
        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
    }`;

  return (
    <div className="space-y-5 pb-16">
      <header className="bio-card relative overflow-hidden rounded-[2.4rem] sm:rounded-[3rem] px-5 sm:px-8 lg:px-10 py-7 sm:py-9">
        <div className="bio-orb -top-24 -end-16 h-72 w-72 bg-blue-500/20" aria-hidden="true" />
        <div className="bio-orb -bottom-28 -start-16 h-72 w-72 bg-emerald-500/15" aria-hidden="true" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <SectionLogo section="scientists" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
            <span className="bio-chip">
              {loc({ tr: 'Bilim tarihi ve insanları', en: 'History & people of science' })}
            </span>
          </div>
          <h1 className="mt-2.5 text-2xl sm:text-4xl font-extrabold tracking-tight bio-text-gradient">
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
              className="w-full rounded-full bg-white/80 dark:bg-white/[0.06] border border-slate-900/[0.08] dark:border-white/10 ps-10 pe-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition"
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <aside className="xl:col-span-3 min-w-0">
          {/* Telefonda Dinamik Ada tarzı alan seçici */}
          <FieldIsland active={fieldFilter} onSelect={setFieldFilter} />
          <nav
            className="hidden sm:flex xl:flex-col gap-1.5 overflow-x-auto pb-1 xl:pb-0 xl:sticky xl:top-20 xl:max-h-[calc(100vh-6rem)] xl:overflow-y-auto bio-panel p-1.5"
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
                  <ScientistCard
                    key={scientist.id}
                    scientist={scientist}
                    expanded={selectedId === scientist.id}
                    onToggle={() => setSelectedId((prev) => (prev === scientist.id ? null : scientist.id))}
                  />
                ))}
              </div>
            </section>
          ))}

          {visibleCount === 0 && (
            <div className="bio-card rounded-[2rem] sm:rounded-[2.4rem] p-8 text-center text-sm text-slate-500">
              {loc({ tr: 'Aramanla eşleşen bilim insanı bulunamadı.', en: 'No scientist matched your search.' })}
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
