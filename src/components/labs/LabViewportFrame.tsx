import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { useDeviceProfile } from '../../utils/device';

interface LabViewportFrameProps {
  /** Optional theme override; defaults to BioverseContext theme. */
  isDark?: boolean;
  /** Error state when WebGL fails or context is lost. */
  error?: boolean;
  errorTitle?: string;
  errorDescription?: string;
  onRetry?: () => void;
  retryLabel?: string;
  /** Minimal floating controls placed at the top-left of the viewport. */
  topLeft?: React.ReactNode;
  /** Minimal floating controls placed at the top-right of the viewport. */
  topRight?: React.ReactNode;
  /** Minimal floating controls placed at the bottom-left / center of the viewport. */
  bottomBar?: React.ReactNode;
  /** Optional hint text rendered discretely on bottom-right. */
  hint?: string;
  /** Touch-device variant of the hint (drag/pinch/tap wording instead of scroll). */
  touchHint?: string;
  /** Extra classes for height/sizing. */
  className?: string;
  children: React.ReactNode;
}

/**
 * Shared BioDigital / Mol* inspired 3D laboratory viewport shell built with
 * pure Tailwind CSS v4 utilities, i18n error recovery, and non-overlapping HUDs.
 */
export const LabViewportFrame: React.FC<LabViewportFrameProps> = ({
  isDark,
  error = false,
  errorTitle,
  errorDescription,
  onRetry,
  retryLabel,
  topLeft,
  topRight,
  bottomBar,
  hint,
  touchHint,
  className = 'h-[350px] sm:h-[520px]',
  children,
}) => {
  const { theme, loc } = useBioverse();
  const { isTouch } = useDeviceProfile();
  const resolvedDark = isDark ?? theme === 'dark';
  const resolvedHint = isTouch && touchHint ? touchHint : hint;

  const resolvedErrorTitle =
    errorTitle ??
    loc({
      tr: '3D görünüm yüklenemedi',
      en: 'Unable to load 3D viewport',
    });
  const resolvedErrorDescription =
    errorDescription ??
    loc({
      tr: 'Tarayıcı grafik belleği sıfırlandı veya bu cihazda WebGL desteklenmiyor.',
      en: 'Browser graphics memory was reset or WebGL is unavailable on this device.',
    });
  const resolvedRetryLabel =
    retryLabel ??
    loc({
      tr: 'Yeniden Dene',
      en: 'Retry',
    });

  const surfaceClasses = resolvedDark
    ? 'border-white/10 bg-radial from-[#141e34] via-[#0b1220] to-[#070b14]'
    : 'border-slate-900/[0.06] bg-radial from-white via-slate-50 to-slate-100/90';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[1.6rem] border shadow-[0_18px_40px_-30px_rgba(15,23,42,0.45)] select-none ${surfaceClasses} ${className}`}
    >
      {/* 3D Canvas slot */}
      <div className="relative h-full w-full">{children}</div>

      {/* Floating Top HUD (single flex row prevents mobile overlap) */}
      {(topLeft || topRight) && (
        <div className="pointer-events-none absolute top-2.5 inset-x-2.5 sm:top-3 sm:inset-x-3 z-20 flex flex-wrap items-start justify-between gap-2">
          <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 min-w-0">
            {topLeft}
          </div>
          {topRight && (
            <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 ms-auto">
              {topRight}
            </div>
          )}
        </div>
      )}

      {/* Floating Bottom Controls */}
      {(bottomBar || resolvedHint) && (
        <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 sm:bottom-3 sm:inset-x-3 z-20 flex flex-wrap items-end justify-between gap-2">
          <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 min-w-0">
            {bottomBar}
          </div>
          {resolvedHint && (
            <span className="hidden sm:inline-block ms-auto max-w-full rounded-md bg-slate-900/65 px-2.5 py-1 text-[10px] sm:text-[11px] font-medium text-white/90 backdrop-blur-sm">
              {resolvedHint}
            </span>
          )}
        </div>
      )}

      {/* Graceful WebGL error / context-loss overlay */}
      {error && (
        <div
          role="alert"
          className="absolute inset-0 z-30 grid place-items-center bg-slate-950/70 p-4 sm:p-6 text-center backdrop-blur-sm"
        >
          <div className="max-w-sm rounded-[1.5rem] border border-white/15 bg-white/[0.06] p-5 text-white shadow-[0_24px_60px_-24px_rgba(2,6,23,0.85)] backdrop-blur-xl">
            <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-amber-400/15 ring-1 ring-amber-300/30">
              <AlertCircle className="h-5 w-5 text-amber-300" />
            </span>
            <h3 className="mt-3 text-sm font-semibold">{resolvedErrorTitle}</h3>
            <p className="mt-1 text-xs text-slate-300 leading-relaxed">
              {resolvedErrorDescription}
            </p>
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {resolvedRetryLabel}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
