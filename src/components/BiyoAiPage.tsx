import React from 'react';
import {
  Activity,
  ArrowRight,
  Atom,
  Calculator,
  Compass,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Microscope,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { BiyoAiChat } from './BiyoAiChat';
import { BiyoAiLogo } from './BiyoAiLogo';

export const BiyoAiPage: React.FC = () => {
  const { loc, navigate } = useBioverse();
  const t = (trText: string, enText: string) => loc({ tr: trText, en: enText });

  const capabilities = [
    {
      icon: Activity,
      tone: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300',
      title: t('Biyoloji ve vücut sistemleri', 'Biology and body systems'),
      text: t(
        'Hücre, genetik, organ sistemleri, ekoloji ve evrim sorularını adım adım açıklar.',
        'Explains cell, genetics, organ systems, ecology and evolution step by step.',
      ),
    },
    {
      icon: FlaskConical,
      tone: 'bg-sky-500/12 text-sky-700 dark:text-sky-300',
      title: t('Fizik ve kimya', 'Physics and chemistry'),
      text: t(
        'Kuvvet, enerji, asit-baz, mol ve çözelti hesaplarında kısa ve net anlatım yapar.',
        'Gives short, clear answers on force, energy, acids and bases, moles and solutions.',
      ),
    },
    {
      icon: Calculator,
      tone: 'bg-amber-500/12 text-amber-700 dark:text-amber-300',
      title: t('Temel matematik', 'Basic math'),
      text: t(
        'Oran, yüzde, üslü sayı ve grafik okuma gibi konularda çözüm yolu gösterir.',
        'Shows the solution path for ratios, percentages, powers and graph reading.',
      ),
    },
    {
      icon: Compass,
      tone: 'bg-violet-500/12 text-violet-700 dark:text-violet-300',
      title: t('Bioverse rehberi', 'Bioverse guide'),
      text: t(
        'Sitede aradığın bölümü söyler: laboratuvar, test, yazılı sınav veya sözlük.',
        'Tells you which part of the site to open: lab, test, written exam or glossary.',
      ),
    },
  ];

  const subjects = [
    { icon: Atom, label: t('Hücre ve genetik', 'Cell and genetics') },
    { icon: Activity, label: t('İnsan biyolojisi', 'Human biology') },
    { icon: Microscope, label: t('Mikroskop ve laboratuvar', 'Microscope and lab') },
    { icon: GraduationCap, label: t('9. sınıf konuları', 'Grade 9 topics') },
  ];

  const shortcuts = [
    { icon: Microscope, label: t('3D hücre laboratuvarı', '3D cell lab'), section: 'labs', item: 'cell-3d' },
    { icon: Activity, label: t('İnsan vücudu atlası', 'Human body atlas'), section: 'human-biology', item: undefined },
    { icon: Atom, label: t('Genetik ve bölünme', 'Genetics and division'), section: 'genetics', item: undefined },
    { icon: GraduationCap, label: t('9. sınıf dersleri', 'Grade 9 lessons'), section: 'grade9', item: 'lessons' },
  ] as const;

  return (
    <div className="space-y-4 sm:space-y-5 pb-16">
      <div className="bio-card relative overflow-hidden rounded-[2.4rem] sm:rounded-[3rem] px-5 sm:px-8 lg:px-10 py-7 sm:py-9">
        <div className="bio-orb -top-24 -end-16 h-72 w-72 bg-blue-500/25" aria-hidden="true" />
        <div className="bio-orb -bottom-28 -start-16 h-72 w-72 bg-violet-500/15" aria-hidden="true" />
        <div className="relative">
          <span className="bio-chip mb-3">
            <Sparkles className="w-3 h-3" />
            {t('Biyoloji, fizik, kimya ve temel matematik asistanı', 'Biology, physics, chemistry & basic math assistant')}
          </span>
          <div className="flex items-center gap-3.5">
            <BiyoAiLogo className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 drop-shadow-sm" />
            <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold bio-text-gradient tracking-tight leading-[1.08]">
              Biyo AI
            </h1>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2.5 max-w-2xl leading-relaxed">
            {t(
              'Biyoloji, fizik, kimya ve temel matematik sorularını yanıtlar; Bioverse’de bir şeyi nereye girerek bulacağını söyler. Ana odağı biyolojidir.',
              'Answers biology, physics, chemistry and basic math questions, and tells you where to find things in Bioverse. Biology is its main focus.',
            )}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {[
              t('Türkçe ve İngilizce', 'Turkish and English'),
              t('Ders ve site bilgisi birlikte', 'Lessons and site help in one place'),
              t('Sohbet geçmişi saklanır', 'Chat history is kept'),
            ].map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/[0.08] dark:border-white/10 bg-white/60 dark:bg-white/[0.06] px-3 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 items-start">
        <div className="lg:col-span-2 min-w-0">
          <BiyoAiChat />
        </div>

        <aside className="space-y-3 sm:space-y-4 min-w-0">
          <div className="bio-card rounded-[1.6rem] p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-8 rounded-xl bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 grid place-items-center">
                <Sparkles className="w-4 h-4" />
              </span>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {t('Neler yapabilir', 'What it can do')}
              </h2>
            </div>
            <div className="space-y-2.5">
              {capabilities.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div key={cap.title} className="flex items-start gap-2.5">
                    <span className={`w-7 h-7 shrink-0 rounded-lg grid place-items-center ${cap.tone}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 dark:text-white">{cap.title}</div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">{cap.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bio-card rounded-[1.6rem] p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-8 h-8 rounded-xl bg-sky-500/12 text-sky-700 dark:text-sky-300 grid place-items-center">
                <Compass className="w-4 h-4" />
              </span>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {t('Hızlı konu seçimi', 'Quick topics')}
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {subjects.map((s) => {
                const Icon = s.icon;
                return (
                  <span
                    key={s.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-200"
                  >
                    <Icon className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                    {s.label}
                  </span>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
              {t(
                'Bu konuları sohbete yazarak başlayabilirsin. Örnek: “Mitokondri neden çift zarlı?”',
                'Type these topics in the chat to start. Example: “Why does a mitochondrion have two membranes?”',
              )}
            </p>
          </div>

          <div className="bio-card rounded-[1.6rem] p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-8 h-8 rounded-xl bg-amber-500/12 text-amber-700 dark:text-amber-300 grid place-items-center">
                <Lightbulb className="w-4 h-4" />
              </span>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {t('Daha iyi yanıt için', 'For better answers')}
              </h2>
            </div>
            <ul className="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
              <li className="flex gap-1.5">
                <span className="text-emerald-600 dark:text-emerald-400">•</span>
                {t('Sınıfını ve konuyu birlikte yaz.', 'Mention your grade and the topic.')}
              </li>
              <li className="flex gap-1.5">
                <span className="text-emerald-600 dark:text-emerald-400">•</span>
                {t('Tek soruda tek şey sor; çok parçalı soruyu bölerek sor.', 'Ask one thing at a time.')}
              </li>
              <li className="flex gap-1.5">
                <span className="text-emerald-600 dark:text-emerald-400">•</span>
                {t('“Kısaca anlat” ya da “örnekle” diyerek uzunluğu ayarla.', 'Say “briefly” or “with an example” to set the length.')}
              </li>
            </ul>
          </div>

          <div className="bio-card rounded-[1.6rem] p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-8 h-8 rounded-xl bg-violet-500/12 text-violet-700 dark:text-violet-300 grid place-items-center">
                <ArrowRight className="w-4 h-4" />
              </span>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {t('Doğrudan git', 'Jump straight in')}
              </h2>
            </div>
            <div className="space-y-1.5">
              {shortcuts.map((s) => {
                const Icon = s.icon;
                return (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() =>
                      s.item
                        ? navigate(s.section as Parameters<typeof navigate>[0], s.item)
                        : navigate(s.section as Parameters<typeof navigate>[0])
                    }
                    className="w-full inline-flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.05] px-2.5 py-2 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:border-emerald-500/60 hover:text-emerald-800 dark:hover:text-emerald-300 transition"
                  >
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      <Icon className="w-3.5 h-3.5 shrink-0 text-slate-500 dark:text-slate-400" />
                      <span className="truncate">{s.label}</span>
                    </span>
                    <ArrowRight className="w-3 h-3 shrink-0 opacity-60" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[1.4rem] border border-slate-900/[0.06] dark:border-white/10 bg-white/50 dark:bg-white/[0.04] px-3.5 py-3 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 mt-0.5" />
            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {t(
                'Yanıtlar yapay zekâ ile üretilir. Sınav ve sağlık kararlarında bilgiyi ders kitabından doğrula.',
                'Answers are generated by AI. Check exam and health decisions against your textbook.',
              )}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
