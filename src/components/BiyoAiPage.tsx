import React from 'react';
import { Sparkles } from 'lucide-react';
import { useBioverse } from '../context/BioverseContext';
import { BiyoAiChat } from './BiyoAiChat';
import { BiyoAiLogo } from './BiyoAiLogo';

export const BiyoAiPage: React.FC = () => {
  const { loc } = useBioverse();
  const t = (trText: string, enText: string) => loc({ tr: trText, en: enText });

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
        </div>
      </div>

      <BiyoAiChat />
    </div>
  );
};
