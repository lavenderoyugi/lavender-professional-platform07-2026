"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

type CareerCardProps = {
  year: string;
  title: string;
  company: string;
  location: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
  achievement: string;
  impact: string;
  reflection?: string;
  defaultOpen?: boolean;
};

export default function CareerCard({
  year,
  title,
  company,
  location,
  summary,
  responsibilities,
  skills,
  achievement,
  impact,
  reflection,
  defaultOpen = false,
}: CareerCardProps) {
  const t = useTranslations("careerCard");
  const [open, setOpen] = useState(defaultOpen);

  return (
    <article className="rounded-2xl border border-violet-500/20 bg-zinc-900 shadow-lg transition-all duration-300 hover:border-violet-400/60 md:rounded-3xl">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-400 md:gap-6 md:p-6"
      >
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400 md:text-sm">
            {year}
          </p>
          <h3 className="mt-2 text-xl font-bold leading-snug text-white md:text-2xl">
            {title}
          </h3>
          <p className="mt-1.5 text-sm text-gray-400 md:text-base">
            {company} <span aria-hidden="true">·</span> {location}
          </p>
        </div>

        <span
          aria-hidden="true"
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-violet-400/30 text-violet-300 transition-all duration-300 md:h-10 md:w-10 ${open ? "rotate-180 border-violet-400/60 bg-violet-500/10" : "hover:border-violet-400/60"}`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              d="m6 9 6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      <div
        className={`${open ? "block" : "hidden"} border-t border-white/10 px-5 pb-6 pt-6 md:px-7 md:pb-7`}
      >
        <p className="leading-7 text-gray-300 md:leading-8">{summary}</p>

        <div className="mt-7">
          <h4 className="mb-3 text-base font-semibold text-violet-300 md:text-lg">
            {t("responsibilities")}
          </h4>
          <ul className="space-y-2.5 text-gray-300">
            {responsibilities.map((item, index) => (
              <li key={index} className="leading-7">
                <span aria-hidden="true" className="mr-2 text-violet-400">—</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7">
          <h4 className="mb-3 text-base font-semibold text-violet-300 md:text-lg">
            {t("skills")}
          </h4>
          <div className="flex flex-wrap gap-2.5">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="rounded-full bg-violet-600/20 px-3.5 py-1.5 text-sm font-medium text-violet-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 rounded-2xl border border-violet-500/20 bg-black/30 p-5 md:p-6">
          <h4 className="text-base font-semibold text-violet-300 md:text-lg">
            {t("achievement")}
          </h4>
          <p className="mt-2.5 leading-7 text-gray-300 md:leading-8">{achievement}</p>
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-black/30 p-5 md:p-6">
          <h4 className="text-base font-semibold text-violet-300 md:text-lg">
            {t("impact")}
          </h4>
          <p className="mt-2.5 leading-7 text-gray-300 md:leading-8">{impact}</p>
        </div>

        {reflection && (
          <div className="relative mt-6 overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-600/10 via-zinc-900 to-black p-5 md:mt-7 md:rounded-3xl md:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-violet-400">
              {t("reflection")}
            </p>
            <blockquote className="mt-3 max-w-3xl text-lg italic leading-8 text-white md:mt-4 md:text-xl md:leading-9">
              {reflection}
            </blockquote>
          </div>
        )}
      </div>
    </article>
  );
}
