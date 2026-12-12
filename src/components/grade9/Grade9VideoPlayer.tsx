import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Loader2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Subtitles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useBioverse } from '../../context/BioverseContext';
import { LESSON_AUDIO_MANIFEST } from '../../data/grade9/lessonAudioManifest';
import { getLessonVideoScript } from '../../data/grade9/lessonVideoScripts';
import type { LessonVoiceId } from '../../types/grade9';
import { LessonVideoSceneStage, accentFor } from './LessonVideoScene';

interface Grade9VideoPlayerProps {
  lessonId: string;
  title: string;
  initialSceneIndex?: number;
  onCompleted?: () => void;
  onSceneChange?: (sceneIndex: number) => void;
}

const SPEEDS = [1, 1.25, 1.5] as const;

const VOICE_OPTIONS: Array<{ id: LessonVoiceId; label: string; hint: string }> = [
  { id: 'erkek', label: 'Ses 1 · Erkek', hint: 'Sakin anlatım' },
  { id: 'kadin', label: 'Ses 2 · Kadın', hint: 'Akıcı anlatım' },
];

function formatTime(value: number): string {
  if (!Number.isFinite(value) || value < 0) return '0:00';
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export const Grade9VideoPlayer: React.FC<Grade9VideoPlayerProps> = ({
  lessonId,
  title,
  initialSceneIndex = 0,
  onCompleted,
  onSceneChange,
}) => {
  const { loc } = useBioverse();
  const script = useMemo(() => getLessonVideoScript(lessonId), [lessonId]);
  const audioEntry = LESSON_AUDIO_MANIFEST.lessons[lessonId];

  const [voice, setVoice] = useState<LessonVoiceId>('erkek');
  const track = audioEntry?.[voice];
  const hasAudio = Boolean(track && track.src);

  const scenes = script?.scenes ?? [];
  const sceneCount = Math.max(1, scenes.length);
  const fallbackDuration = sceneCount * 9;

  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(track?.duration ?? fallbackDuration);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [speed, setSpeed] = useState<number>(1);
  const [buffering, setBuffering] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pendingRef = useRef<{ time: number; play: boolean } | null>(null);
  const startedRef = useRef(false);

  const cues = useMemo(() => {
    if (track?.scenes?.length) return track.scenes;
    const each = fallbackDuration / sceneCount;
    return scenes.map((scene, index) => ({ id: scene.id, start: index * each, duration: each }));
  }, [track, fallbackDuration, sceneCount, scenes]);

  const activeSceneIndex = useMemo(() => {
    if (!cues.length) return 0;
    let index = 0;
    for (let i = 0; i < cues.length; i += 1) {
      if (time + 0.04 >= cues[i].start) index = i;
    }
    return Math.min(index, sceneCount - 1);
  }, [time, cues, sceneCount]);

  const activeScene = scenes[activeSceneIndex] ?? scenes[0];
  const activeCue = cues[activeSceneIndex];
  const sceneProgress = activeCue
    ? Math.min(1, Math.max(0, (time - activeCue.start) / Math.max(0.5, activeCue.duration)))
    : 0;
  const palette = accentFor(script?.accent ?? 'aqua');

  useEffect(() => {
    onSceneChange?.(activeSceneIndex);
  }, [activeSceneIndex, onSceneChange]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !hasAudio) return;
    audio.pause();
    audio.load();
    const seek = pendingRef.current ?? {
      time: initialSceneIndex > 0 && !startedRef.current ? cues[initialSceneIndex]?.start ?? 0 : 0,
      play: false,
    };
    const apply = () => {
      const max = Math.max(0, (audio.duration || duration) - 0.15);
      audio.currentTime = Math.min(Math.max(0, seek.time), max);
      setTime(audio.currentTime);
      audio.playbackRate = speed;
      if (seek.play) void audio.play().catch(() => setPlaying(false));
      pendingRef.current = null;
      startedRef.current = true;
    };
    if (audio.readyState >= 1) apply();
    else audio.addEventListener('loadedmetadata', apply, { once: true });
    return () => audio.removeEventListener('loadedmetadata', apply);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [voice, track?.src, hasAudio]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = speed;
    audio.muted = muted;
  }, [speed, muted, voice]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !hasAudio) return;
    if (audio.paused) void audio.play().catch(() => setPlaying(false));
    else audio.pause();
  }, [hasAudio]);

  const seekTo = useCallback(
    (seconds: number) => {
      const audio = audioRef.current;
      const clamped = Math.min(Math.max(0, seconds), Math.max(0, duration));
      setTime(clamped);
      if (audio && hasAudio) audio.currentTime = clamped;
    },
    [duration, hasAudio],
  );

  const restart = useCallback(() => {
    seekTo(0);
    const audio = audioRef.current;
    if (audio && hasAudio) void audio.play().catch(() => setPlaying(false));
  }, [seekTo, hasAudio]);

  const switchVoice = useCallback(
    (next: LessonVoiceId) => {
      if (next === voice) return;
      const audio = audioRef.current;
      pendingRef.current = { time: audio?.currentTime ?? time, play: audio ? !audio.paused : playing };
      setBuffering(true);
      setVoice(next);
    },
    [voice, time, playing],
  );

  const jumpScene = useCallback(
    (index: number) => {
      const cue = cues[index];
      if (!cue) return;
      seekTo(cue.start);
      if (hasAudio && !playing) togglePlay();
    },
    [cues, seekTo, hasAudio, playing, togglePlay],
  );

  const handleEnded = useCallback(() => {
    setPlaying(false);
    setTime(duration);
    onCompleted?.();
  }, [duration, onCompleted]);

  if (!script || !activeScene) {
    return (
      <div className="rounded-lg border border-slate-200 dark:border-white/10 p-4 text-xs text-slate-600 dark:text-slate-300">
        {loc({ tr: 'Bu konu için video senaryosu bulunamadı.', en: 'No video script found for this topic.' })}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0d1517]">
      {/* Üst bilgi */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-white/5 px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="rounded-md bg-teal-700/10 dark:bg-teal-500/15 px-2 py-0.5 text-[10px] font-semibold text-teal-800 dark:text-teal-300">
            Animasyonlu konu anlatımı
          </span>
          <span className="truncate text-[11px] text-slate-500 dark:text-slate-400">{title}</span>
        </div>
        <span className="shrink-0 text-[10px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
          {activeSceneIndex + 1} / {sceneCount}
        </span>
      </div>

      {/* Sahne */}
      <div className="relative aspect-video w-full bg-[#020617]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScene.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <LessonVideoSceneStage
              scene={activeScene}
              accent={script.accent}
              playing={playing}
              progress={sceneProgress}
            />
          </motion.div>
        </AnimatePresence>

        {showSubtitles && activeScene.caption && (
          <div className="absolute inset-x-3 bottom-3 sm:inset-x-6">
            <p className="rounded-md bg-black/70 px-3 py-1.5 text-center text-[11px] leading-snug text-slate-100 sm:text-xs">
              {activeScene.caption}
            </p>
          </div>
        )}

        {!playing && (
          <button
            type="button"
            onClick={togglePlay}
            disabled={!hasAudio}
            aria-label={loc({ tr: 'Oynat', en: 'Play' })}
            className="absolute inset-0 flex items-center justify-center bg-slate-950/35 transition hover:bg-slate-950/45 disabled:cursor-not-allowed"
          >
            <span
              className="flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg"
              style={{ backgroundColor: palette.from }}
            >
              {buffering ? <Loader2 className="h-6 w-6 animate-spin" /> : <Play className="ms-0.5 h-6 w-6" />}
            </span>
          </button>
        )}
      </div>

      {/* Kontroller */}
      <div className="px-3 pt-2.5 pb-2 sm:px-4">
        <div className="relative">
          <input
            type="range"
            min={0}
            max={Math.max(1, duration)}
            step={0.1}
            value={Math.min(time, duration)}
            onChange={(event) => seekTo(Number(event.target.value))}
            disabled={!hasAudio}
            aria-label={loc({ tr: 'Video zaman çizelgesi', en: 'Video timeline' })}
            className="bio-video-range w-full"
            style={
              {
                '--bio-range-fill': `${Math.min(100, Math.max(0, (time / Math.max(1, duration)) * 100))}%`,
              } as React.CSSProperties
            }
          />
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2">
            {cues.map((cue, index) => (
              <span
                key={cue.id}
                className="absolute h-2 w-0.5 -translate-y-1/2 rounded-full bg-slate-500/70"
                style={{ left: `${(cue.start / Math.max(1, duration)) * 100}%` }}
                title={`Sahne ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={togglePlay}
              disabled={!hasAudio}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-white px-3 py-1.5 text-xs font-semibold text-white dark:text-slate-900 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? loc({ tr: 'Duraklat', en: 'Pause' }) : loc({ tr: 'Oynat', en: 'Play' })}
            </button>
            <button
              type="button"
              onClick={() => seekTo(time - 10)}
              disabled={!hasAudio}
              aria-label={loc({ tr: '10 saniye geri', en: 'Back 10 seconds' })}
              className="rounded-lg border border-slate-200 dark:border-white/10 p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 disabled:opacity-40"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => seekTo(time + 10)}
              disabled={!hasAudio}
              aria-label={loc({ tr: '10 saniye ileri', en: 'Forward 10 seconds' })}
              className="rounded-lg border border-slate-200 dark:border-white/10 p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 disabled:opacity-40"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={restart}
              disabled={!hasAudio}
              aria-label={loc({ tr: 'Başa sar', en: 'Restart' })}
              className="rounded-lg border border-slate-200 dark:border-white/10 p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <span className="ms-1 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
              {formatTime(time)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setMuted((v) => !v)}
              aria-label={loc({ tr: 'Sesi aç/kapat', en: 'Mute/unmute' })}
              className={`rounded-lg border p-1.5 transition ${
                muted
                  ? 'border-rose-300 bg-rose-50 text-rose-600 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-300'
                  : 'border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => setShowSubtitles((v) => !v)}
              aria-label={loc({ tr: 'Altyazı', en: 'Subtitles' })}
              className={`rounded-lg border p-1.5 transition ${
                showSubtitles
                  ? 'border-sky-300 bg-sky-50 text-sky-700 dark:border-sky-500/40 dark:bg-sky-500/10 dark:text-sky-300'
                  : 'border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              <Subtitles className="h-3.5 w-3.5" />
            </button>
            <div className="ms-1 flex items-center gap-0.5">
              {SPEEDS.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setSpeed(value)}
                  className={`rounded px-1.5 py-1 text-[10.5px] font-mono tabular-nums transition ${
                    speed === value
                      ? 'bg-slate-900 dark:bg-white font-semibold text-white dark:text-slate-900'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10'
                  }`}
                >
                  {value}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Ses seçimi */}
      <div className="border-t border-slate-200 dark:border-white/5 px-3 py-2.5 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
          <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
            {loc({ tr: 'Seslendirme', en: 'Narration' })}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500">
            {loc({ tr: 'Ses değiştirince kaldığın yerden devam eder.', en: 'Switching keeps your position.' })}
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {VOICE_OPTIONS.map((option) => {
            const selected = voice === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => switchVoice(option.id)}
                aria-pressed={selected}
                className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-start transition ${
                  selected
                    ? 'border-teal-600 bg-teal-50 dark:border-teal-400/60 dark:bg-teal-500/10'
                    : 'border-slate-200 hover:border-slate-300 dark:border-white/10 dark:hover:border-white/20'
                }`}
              >
                <span>
                  <span className="block text-xs font-semibold text-slate-900 dark:text-white">{option.label}</span>
                  <span className="block text-[10px] text-slate-500 dark:text-slate-400">{option.hint}</span>
                </span>
                {selected && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-teal-700 dark:text-teal-300">
                    {buffering ? <Loader2 className="h-3 w-3 animate-spin" /> : <span className="h-1.5 w-1.5 rounded-full bg-teal-600 dark:bg-teal-400" />}
                    Seçili
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sahne şeridi */}
      <div className="border-t border-slate-200 dark:border-white/5 px-3 py-2.5 sm:px-4">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            {loc({ tr: 'Konu akışı', en: 'Lesson flow' })}
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500">
            {loc({ tr: 'Sahneye tıkla ve atla', en: 'Click a scene to jump' })}
          </span>
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {scenes.map((scene, index) => {
            const active = index === activeSceneIndex;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => jumpScene(index)}
                className={`shrink-0 w-40 rounded-lg border px-2.5 py-1.5 text-start transition ${
                  active
                    ? 'border-teal-600 bg-teal-50 dark:border-teal-400/60 dark:bg-teal-500/10'
                    : 'border-slate-200 hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5'
                }`}
              >
                <span className="block font-mono text-[9px] uppercase tracking-wide text-slate-400">
                  Sahne {index + 1}
                </span>
                <span className="block truncate text-[11px] font-medium text-slate-800 dark:text-slate-100">
                  {scene.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <audio
        ref={audioRef}
        src={hasAudio ? track.src : undefined}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onWaiting={() => setBuffering(true)}
        onPlaying={() => setBuffering(false)}
        onCanPlay={() => setBuffering(false)}
        onLoadedMetadata={(event) => {
          const audio = event.currentTarget;
          setDuration(Number.isFinite(audio.duration) ? audio.duration : track?.duration ?? fallbackDuration);
        }}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onEnded={handleEnded}
        onError={() => setBuffering(false)}
        className="hidden"
      />
    </div>
  );
};
