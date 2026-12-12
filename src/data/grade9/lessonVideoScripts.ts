import raw from './lessonVideoScripts.json';
import type { Grade9LessonVideoScript } from '../../types/grade9';

interface LessonVideoScriptFile {
  version: number;
  language: string;
  lessons: Grade9LessonVideoScript[];
}

const parsed = raw as unknown as LessonVideoScriptFile;

export const LESSON_VIDEO_SCRIPTS: Grade9LessonVideoScript[] = parsed.lessons;

export const LESSON_VIDEO_SCRIPT_MAP: Record<string, Grade9LessonVideoScript> = Object.fromEntries(
  parsed.lessons.map((script) => [script.lessonId, script]),
);

export function getLessonVideoScript(lessonId: string): Grade9LessonVideoScript | undefined {
  return LESSON_VIDEO_SCRIPT_MAP[lessonId];
}
