import React from "react";

export type Locale = "fr" | "ar" | "en";

export interface StudentDashboardSurfaceProps {
  locale: Locale;
  studentName: string;
  levelLabel: string;
  xp: number;
  streakDays: number;
  chaptersCompleted: number;
  mockExamsCount: number;
  dailyChallengeTitle: string;
  onResumeChapter?: () => void;
  onOpenDailyChallenge?: () => void;
}

export function StudentDashboardSurface({
  locale,
  studentName,
  levelLabel,
  xp,
  streakDays,
  chaptersCompleted,
  mockExamsCount,
  dailyChallengeTitle,
  onResumeChapter,
  onOpenDailyChallenge,
}: StudentDashboardSurfaceProps) {
  const isRtl = locale === "ar";

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-[#F7F9FC] p-4 sm:p-6 lg:p-8 text-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[#E6ECF5] bg-white/90 p-6 shadow-sm backdrop-blur-md">
          <div className="space-y-1">
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB]">
              {levelLabel}
            </span>
            <h1 className="text-2xl font-bold tracking-tight">OLYMPIAADE — {studentName}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-[#E6ECF5] bg-[#F7F9FC] px-4 py-2 text-start">
              <div className="text-xs text-[#475569]">XP</div>
              <div className="olympia-math-ltr text-lg font-bold text-[#7C3AED]">{xp}</div>
            </div>
            <div className="rounded-2xl border border-[#E6ECF5] bg-[#F7F9FC] px-4 py-2 text-start">
              <div className="text-xs text-[#475569]">Streak</div>
              <div className="olympia-math-ltr text-lg font-bold text-[#059669]">{streakDays}j</div>
            </div>
            <button
              type="button"
              onClick={onResumeChapter}
              className="rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              6AEP
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-[20px] border border-[#E6ECF5] bg-white p-5">
            <div className="text-xs font-medium text-[#475569]">Chapitres / Chapters</div>
            <div className="olympia-math-ltr mt-2 text-2xl font-bold">{chaptersCompleted} / 20</div>
          </div>
          <div className="rounded-[20px] border border-[#E6ECF5] bg-white p-5">
            <div className="text-xs font-medium text-[#475569]">Épreuves blanches /60</div>
            <div className="olympia-math-ltr mt-2 text-2xl font-bold text-[#7C3AED]">{mockExamsCount} / 4</div>
          </div>
          <div className="rounded-[20px] border border-orange-200 bg-gradient-to-br from-orange-50 to-white p-5">
            <div className="text-xs font-semibold text-[#EA580C]">{dailyChallengeTitle}</div>
            <button
              type="button"
              onClick={onOpenDailyChallenge}
              className="mt-3 rounded-xl bg-[#EA580C] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-orange-700"
            >
              Start
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
