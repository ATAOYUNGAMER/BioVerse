import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useBioverse } from '../context/BioverseContext';
import { BiyoAiChat } from './BiyoAiChat';
import { BiyoAiLogo } from './BiyoAiLogo';

/** Masaüstünde sağ altta duran Biyo AI düğmesi; tıklanınca sağdan sohbet paneli açar. */
export const BiyoAiFloating: React.FC = () => {
  const { isRtl, loc } = useBioverse();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={loc({ tr: 'Biyo AI sohbetini aç', en: 'Open Biyo AI chat' })}
        title="Biyo AI"
        className="hidden md:flex fixed bottom-6 end-6 z-40 w-14 h-14 rounded-full items-center justify-center shadow-[0_10px_30px_rgba(4,120,87,0.45)] ring-2 ring-emerald-300/60 hover:scale-105 active:scale-95 transition-transform"
      >
        <BiyoAiLogo className="w-14 h-14" />
      </button>

      <AnimatePresence>
        {open && (
          <div className="hidden md:block fixed inset-0 z-[60]">
            <motion.button
              type="button"
              aria-label={loc({ tr: 'Biyo AI sohbetini kapat', en: 'Close Biyo AI chat' })}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/45 backdrop-blur-xs"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Biyo AI"
              initial={{ x: isRtl ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? '-100%' : '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              className="absolute inset-y-0 end-0 w-full max-w-md flex flex-col bg-white dark:bg-slate-900 border-s border-slate-200 dark:border-slate-800 shadow-2xl"
            >
              <BiyoAiChat variant="drawer" onClose={() => setOpen(false)} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
