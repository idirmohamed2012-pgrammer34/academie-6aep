import React from "react";

export type TrackingLocale = "fr" | "ar" | "en";

export interface ParentTrackingSurfaceProps {
  locale: TrackingLocale;
  studentName: string;
  linkStatusLabel: string;
  averageScoreOutOf60: number;
  mistakeCount: number;
  masteryPercent: number;
}

export function ParentTrackingSurface({
  locale,
  studentName,
  linkStatusLabel,
  averageScoreOutOf60,
  mistakeCount,
  masteryPercent,
}: ParentTrackingSurfaceProps) {
  const isRtl = locale === "ar";

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-[#F7F9FC] p-4 sm:p-6 lg:p-8 text-[#0F172A]"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-[#E6ECF5] bg-white p-6">
          <div>
            <h2 className="text-xl font-bold">{studentName}</h2>
            <p className="text-sm text-[#475569]">academie-6aep-suivi</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-[#059669]">
            {linkStatusLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-[20px] border border-[#E6ECF5] bg-white p-5">
            <div className="text-xs text-[#475569]">Moyenne /60</div>
            <div className="olympia-math-ltr mt-2 text-2xl font-bold text-[#2563EB]">
              {averageScoreOutOf60} / 60
            </div>
          </div>
          <div className="rounded-[20px] border border-[#E6ECF5] bg-white p-5">
            <div className="text-xs text-[#475569]">Maîtrise 20 chapitres</div>
            <div className="olympia-math-ltr mt-2 text-2xl font-bold text-[#059669]">
              {masteryPercent}%
            </div>
          </div>
          <div className="rounded-[20px] border border-[#E6ECF5] bg-white p-5">
            <div className="text-xs text-[#475569]">Carnet d&apos;erreurs</div>
            <div className="olympia-math-ltr mt-2 text-2xl font-bold text-[#EA580C]">
              {mistakeCount}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
