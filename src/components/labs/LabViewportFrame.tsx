import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

interface LabViewportFrameProps {
  isDark: boolean;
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
  /** Extra classes for height/sizing. */
  className?: string;
  children: React.ReactNode;
}

/**
 * Shared BioDigital / Mol* inspired 3D laboratory viewport shell.
 * Provides a calm radial studio gradient backdrop, clean floating HUD slots,
 * and graceful WebGL error/context-loss recovery.
 */
export const LabViewportFrame: React.FC<LabViewportFrameProps> = ({
  isDark,
  error = false,
  errorTitle = '3D görünüm yüklenemedi',
  errorDescription = 'Tarayıcı grafik belleği sıfırlandı veya WebGL desteklenmiyor.',
  onRetry,
  retryLabel = 'Yeniden Dene',
  topLeft,
  topRight,
  bottomBar,
  hint,
  className = 'h-[420px] sm:h-[520px]',
  children,
}) => {
  const backdropStyle: React.CSSProperties = isDark
    ? {
        background:
          'radial-gradient(ellipse at 50% 42%, #1d2733 0%, #121922 58%, #0c1117 100%)',
      }
    : {
        background:
          'radial-gradient(ellipse at 50% 42%, #ffffff 0%, #eef2f6 58%, #dde4ec 100%)',
      };

  return (
    <div
      style={backdropStyle}
      className={`relative w-full overflow-hidden rounded-xl border border-slate-200 dark:border-white/10 select-none ${className}`}
    >
      {/* Subtle studio vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          boxShadow: isDark
            ? 'inset 0 0 60px rgba(0,0,0,0.45)'
            : 'inset 0 0 50px rgba(15,23,42,0.06)',
        }}
      />

      {/* 3D Canvas slot */}
      <div className="relative h-full w-full">{children}</div>

      {/* Floating Top-Left HUD */}
      {topLeft && (
        <div className="pointer-events-none absolute top-3 start-3 z-20 flex flex-wrap items-center gap-1.5 max-w-[65%]">
          <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">{topLeft}</div>
        </div>
      )}

      {/* Floating Top-Right HUD */}
      {topRight && (
        <div className="pointer-events-none absolute top-3 end-3 z-20 flex items-center gap-1.5">
          <div className="pointer-events-auto flex items-center gap-1.5">{topRight}</div>
        </div>
      )}

      {/* Floating Bottom Controls */}
      {(bottomBar || hint) && (
        <div className="pointer-events-none absolute bottom-3 inset-x-3 z-20 flex flex-wrap items-end justify-between gap-2">
          <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">{bottomBar}</div>
          {hint && (
            <span className="hidden sm:inline-block rounded-md bg-slate-900/55 dark:bg-black/45 px-2 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm">
              {hint}
            </span>
          )}
        </div>
      )}

      {/* Graceful WebGL error / context-loss overlay */}
      {error && (
        <div className="absolute inset-0 z-30 grid place-items-center bg-slate-950/75 p-6 text-center backdrop-blur-sm">
          <div className="max-w-sm rounded-xl border border-white/15 bg-slate-900 p-5 text-white shadow-xl">
            <AlertCircle className="mx-auto h-7 w-7 text-amber-400" />
            <h3 className="mt-2.5 text-sm font-semibold">{errorTitle}</h3>
            <p className="mt-1 text-xs text-slate-300 leading-relaxed">{errorDescription}</p>
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100 transition"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {retryLabel}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
