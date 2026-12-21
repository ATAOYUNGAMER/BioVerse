import React from 'react';
import { Sparkles } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { BiyoAiChat } from './BiyoAiChat';
import { BiyoAiLogo } from './BiyoAiLogo';

export const BiyoAiPage: React.FC = () => {
  const { loc } = useBioverse();
  const t = (trText: string, enText: string) => loc({ tr: trText, en: enText });

  return (
    <div className="space-y-5 pb-16">
      <div className="relative overflow-hidden rounded-[2rem] bio-panel-strong px-5 sm:px-6 py-5">
        <div className="absolute -top-24 -end-16 w-64 h-64 rounded-full bg-emerald-400/15 blur-[80px]" aria-hidden="true" />
        <span className="bio-chip">
          <Sparkles className="w-3 h-3 inline-block me-1" />
          {t('Biyoloji, fizik, kimya ve temel matematik asistanı', 'Biology, physics, chemistry & basic math assistant')}
        </span>
        <div className="flex items-center gap-3 mt-2.5">
          <BiyoAiLogo className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 drop-shadow-sm" />
          <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Biyo AI
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 max-w-2xl">
          {t(
            'Biyoloji, fizik, kimya ve temel matematik sorularını yanıtlar; Bioverse’de bir şeyi nereye girerek bulacağını söyler. Ana odağı biyolojidir.',
            'Answers biology, physics, chemistry and basic math questions, and tells you where to find things in Bioverse. Biology is its main focus.',
          )}
        </p>
      </div>

      <BiyoAiChat />
    </div>
  );
};
