"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import CareerCard from "./journey/CareerCard";
import { useCareerData } from "@/data/careerData";

type CategoryKey =
  | "work"
  | "education"
  | "entrepreneurship"
  | "personal"
  | "volunteer"
  | "life";
type ViewKey = "overview" | "all" | CategoryKey;

const categoryOrder: CategoryKey[] = [
  "work",
  "education",
  "entrepreneurship",
  "personal",
  "volunteer",
  "life",
];

const categoryInfo: Record<
  CategoryKey,
  { number: string; titleKey: string; subtitleKey: string; shortDescription: string }
> = {
  work: {
    number: "01",
    titleKey: "workTitle",
    subtitleKey: "workSubtitle",
    shortDescription: "Career history, responsibilities and professional achievements",
  },
  education: {
    number: "02",
    titleKey: "educationTitle",
    subtitleKey: "educationSubtitle",
    shortDescription: "Qualifications, training and continued learning",
  },
  entrepreneurship: {
    number: "03",
    titleKey: "entrepreneurshipTitle",
    subtitleKey: "entrepreneurshipSubtitle",
    shortDescription: "Businesses founded, managed and developed",
  },
  personal: {
    number: "04",
    titleKey: "personalTitle",
    subtitleKey: "personalSubtitle",
    shortDescription: "Independent projects and professional initiatives",
  },
  volunteer: {
    number: "05",
    titleKey: "volunteerTitle",
    subtitleKey: "volunteerSubtitle",
    shortDescription: "Digital inclusion and community contribution",
  },
  life: {
    number: "06",
    titleKey: "lifeTitle",
    subtitleKey: "lifeSubtitle",
    shortDescription: "Personal milestones and important transitions",
  },
};

function getFilterCategory(category: string, jobId: number): CategoryKey {
  // Stable record IDs keep the category filters consistent across translations.
  if ([2.5, 3.5, 6].includes(jobId)) return "life";
  if ([4, 9, 10, 11, 15].includes(jobId)) return "education";
  if ([3, 5].includes(jobId)) return "entrepreneurship";
  if ([17].includes(jobId)) return "personal";
  if ([16].includes(jobId)) return "volunteer";

  const value = category.toLowerCase();

  if (value.includes("volunteer") || value.includes("bénévole") || value.includes("freiwill")) return "volunteer";
  if (value.includes("entrepreneur") || value.includes("entrepreneuriat")) return "entrepreneurship";
  if (
    value.includes("training") ||
    value.includes("education") ||
    value.includes("formation") ||
    value.includes("éducation") ||
    value.includes("ausbildung") ||
    value.includes("weiterbildung") ||
    value.includes("orientation") ||
    value.includes("berufsorientierung")
  ) return "education";
  if (
    value.includes("life") ||
    value.includes("vie") ||
    value.includes("leben") ||
    value.includes("transition") ||
    value.includes("milestone") ||
    value.includes("meilenstein")
  ) return "life";

  return "work";
}

function isViewKey(value: string | null): value is ViewKey {
  return value === "all" || value === "work" || value === "education" ||
    value === "entrepreneurship" || value === "personal" ||
    value === "volunteer" || value === "life";
}

export default function JourneySection() {
  const t = useTranslations("journeySection");
  const careerData = useCareerData();
  const [view, setView] = useState<ViewKey>("overview");

  // A missing query opens the category chooser. Explicit URLs can still open
  // a category directly or display the complete journey.
  useEffect(() => {
    const syncFromUrl = () => {
      const value = new URLSearchParams(window.location.search).get("journey");
      setView(isViewKey(value) ? value : "overview");
    };

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const navigateTo = (nextView: ViewKey) => {
    setView(nextView);

    const url = new URL(window.location.href);
    if (nextView === "overview") {
      url.searchParams.delete("journey");
    } else {
      url.searchParams.set("journey", nextView);
    }

    window.history.pushState({ journey: nextView }, "", url);
    window.scrollTo({
      top: document.getElementById("journey")?.offsetTop ?? 0,
      behavior: "smooth",
    });
  };

  const prioritizedIds = [
    15, 16, 14, 17, 13, 18, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3.5, 3, 2.5, 2, 1,
  ];

  const orderedCareer = useMemo(
    () =>
      prioritizedIds
        .map((id) => careerData.find((item) => item.id === id))
        .filter((item): item is (typeof careerData)[number] => Boolean(item)),
    [careerData]
  );

  const journeyGroups = useMemo(
    () =>
      categoryOrder
        .filter((category) => view === "all" || view === category)
        .map((category) => ({
          category,
          jobs: orderedCareer.filter(
            (job) => getFilterCategory(job.category, job.id) === category
          ),
        }))
        .filter((group) => group.jobs.length > 0),
    [orderedCareer, view]
  );

  const categoryCards = categoryOrder.map((category) => ({
    category,
    jobs: orderedCareer.filter(
      (job) => getFilterCategory(job.category, job.id) === category
    ),
  }));

  return (
    <section id="journey" className="bg-black px-6 py-16 text-white md:px-12 md:py-20 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center md:mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-violet-400">
            {t("label")}
          </p>
          <h2 className="mt-4 text-5xl font-extrabold tracking-tight md:text-6xl">
            {t("heading")}
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-zinc-400">
            {t.rich("intro", { date: (chunks) => <strong>{chunks}</strong> })}
          </p>
        </div>

        {view === "overview" ? (
          <div>
            <div className="mb-6 flex flex-col items-center gap-2 text-center">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400">
                Explore by category
              </p>
              <p className="max-w-2xl text-sm leading-6 text-zinc-400">
                Choose the part of my journey you would like to explore.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
              {categoryCards.map(({ category, jobs }) => {
                const info = categoryInfo[category];

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => navigateTo(category)}
                    className="group flex min-h-40 w-full flex-col rounded-2xl border border-violet-500/20 bg-zinc-900/80 p-5 text-left shadow-lg transition duration-300 hover:-translate-y-1 hover:border-violet-400/70 hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 md:min-h-44 md:p-6"
                    aria-label={`Explore ${t(info.titleKey)}`}
                  >
                    <div className="mb-4 flex w-full items-center justify-between">
                      <span className="text-xs font-bold tracking-[0.25em] text-violet-400">
                        {info.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-400/30 text-violet-300 transition group-hover:border-violet-400 group-hover:bg-violet-500/10"
                      >
                        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                          <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                    <h3 className="text-xl font-bold leading-snug text-white transition group-hover:text-violet-200 md:text-2xl">
                      {t(info.titleKey)}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">
                      {info.shortDescription}
                    </p>
                    <div className="mt-auto flex w-full items-center justify-between pt-5">
                      <span className="text-xs font-medium text-zinc-500">
                        {jobs.length} {jobs.length === 1 ? "entry" : "entries"}
                      </span>
                      <span className="text-sm font-semibold text-violet-300 transition group-hover:translate-x-1">
                        Explore category <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => navigateTo("all")}
                className="inline-flex items-center gap-2 rounded-full border border-violet-400/50 bg-violet-600/15 px-6 py-3 text-sm font-semibold text-violet-200 transition hover:border-violet-300 hover:bg-violet-600/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                View All Journey
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-5">
              <button
                type="button"
                onClick={() => navigateTo("overview")}
                className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition hover:text-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <span aria-hidden="true">←</span>
                Back to categories
              </button>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                {view === "all" ? "Complete journey" : "Selected category"}
              </p>
            </div>

            {view === "all" ? (
              <div className="columns-1 gap-8 lg:columns-2">
                {journeyGroups.map(({ category, jobs }) => {
                  const info = categoryInfo[category];

                  return (
                    <section
                      key={category}
                      id={`journey-${category}`}
                      className="mb-10 break-inside-avoid align-top"
                    >
                      <div className="mb-5 flex items-start gap-4">
                        <span aria-hidden="true" className="mt-1 h-10 w-1 shrink-0 rounded-full bg-gradient-to-b from-violet-400 to-violet-700" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold uppercase tracking-[0.28em] text-violet-400">{info.number}</p>
                          <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-white md:text-3xl">{t(info.titleKey)}</h3>
                          <p className="mt-2 text-sm leading-6 text-zinc-400">{t(info.subtitleKey)}</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        {jobs.map((job) => (
                          <CareerCard key={job.id} {...job} defaultOpen={job.id === 15 || job.id === 16} />
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            ) : (
              journeyGroups.map(({ category, jobs }) => {
                const info = categoryInfo[category];

                return (
                  <section key={category}>
                    <div className="mb-6 flex items-start gap-4">
                      <span aria-hidden="true" className="mt-1 h-10 w-1 shrink-0 rounded-full bg-gradient-to-b from-violet-400 to-violet-700" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.28em] text-violet-400">{info.number}</p>
                        <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-white md:text-4xl">{t(info.titleKey)}</h3>
                        <p className="mt-2 text-sm leading-6 text-zinc-400 md:text-base">{t(info.subtitleKey)}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                      {jobs.map((job) => (
                        <CareerCard key={job.id} {...job} defaultOpen={job.id === 15 || job.id === 16} />
                      ))}
                    </div>
                  </section>
                );
              })
            )}
          </div>
        )}
      </div>
    </section>
  );
}
