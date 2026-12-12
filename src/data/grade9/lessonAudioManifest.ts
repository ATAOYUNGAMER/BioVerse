import raw from './lessonAudioManifest.json';
import type { Grade9AudioManifest } from '../../types/grade9';

export const LESSON_AUDIO_MANIFEST = raw as unknown as Grade9AudioManifest;
