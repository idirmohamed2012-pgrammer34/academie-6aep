export type Locale = 'fr' | 'ar' | 'en';
export type UserRole = 'student' | 'guardian';
export type MistakeStatus = 'a_revoir' | 'maitrise';
export type SourceType = 'chapter' | 'exam' | 'flash';

export interface Profile {
  id: string;
  email: string | null;
  display_name: string;
  role: UserRole;
  locale: Locale;
  invite_code: string | null;
  xp: number;
  stars: number;
  streak: number;
  last_visit: string | null;
  level: number;
  sound_on: boolean;
  dark_mode: boolean;
  last_chapter_id: number;
  flash_best: number;
  flash_games: number;
  created_at: string;
  updated_at: string;
}

export interface Guardianship {
  id: string;
  guardian_id: string;
  student_id: string;
  status: 'pending' | 'active' | 'revoked';
  created_at: string;
}

export interface ChapterProgress {
  id: string;
  user_id: string;
  chapter_id: number;
  read_at: string | null;
  best_score: number;
  solved_map: Record<string, boolean>;
  updated_at: string;
}

export interface ExamAttempt {
  id: string;
  user_id: string;
  exam_id: number;
  score: number;
  section_scores: Record<string, number>;
  answers: Record<string, number>;
  duration_seconds: number | null;
  completed_at: string;
}

export interface MistakeEntry {
  id: string;
  user_id: string;
  source_type: SourceType;
  source_id: string;
  chapter_id: number | null;
  exam_id: number | null;
  question_text: string;
  options: string[];
  student_choice: number | null;
  correct_answer: number;
  explanation: string | null;
  error_count: number;
  consecutive_correct: number;
  status: MistakeStatus;
  last_error_at: string;
  last_review_at: string | null;
  updated_at: string;
}

export interface LabProgress {
  id: string;
  user_id: string;
  experiment_id: string;
  material_checks: number[];
  completed_at: string | null;
  updated_at: string;
}

export interface TrapsProgress {
  id: string;
  user_id: string;
  trap_ids: number[];
  updated_at: string;
}

/** Compact quiz item: [question, options, answerIdx, hint, explanation] */
export type QuizItem = [string, string[], number, string, string];

export interface ChapterTip {
  num: string;
  title: string;
  desc: string;
}

export interface Chapter {
  id: number;
  part: number;
  icon: string;
  title: string;
  tool: string | null;
  tips: [string, string, string][];
  warning: string;
  quiz: QuizItem[];
}

export interface ExamQuestion {
  sec: 'A' | 'B' | 'C' | 'D';
  pts: number;
  q: string;
  opts: string[];
  a: number;
  exp: string;
  ch: number;
}

export interface Exam {
  id: number;
  title: string;
  subtitle: string;
  questions: ExamQuestion[];
}

export interface Experiment {
  id: string;
  emoji: string;
  title: string;
  diff: string;
  time: string;
  materials: string[];
  steps: string[];
  science: string;
}

export interface LevelInfo {
  level: number;
  inLevel: number;
  rank: string;
}

export type OfflineOp =
  | { type: 'upsert_chapter'; payload: Partial<ChapterProgress> & { chapter_id: number } }
  | { type: 'insert_exam'; payload: Omit<ExamAttempt, 'id' | 'user_id' | 'completed_at'> }
  | { type: 'upsert_mistake'; payload: Partial<MistakeEntry> & { source_id: string } }
  | { type: 'upsert_lab'; payload: Partial<LabProgress> & { experiment_id: string } }
  | { type: 'upsert_traps'; payload: { trap_ids: number[] } }
  | { type: 'update_profile'; payload: Partial<Profile> };

export interface OfflineQueueItem {
  id: string;
  op: OfflineOp;
  createdAt: number;
}
