"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import CareerCard from "./journey/CareerCard";
import { useCareerData } from "@/data/careerData";

type CategoryKey = "work" | "education" | "entrepreneurship" | "personal" | "volunteer" | "life";
type ViewKey = "overview" | "all" | CategoryKey;

const categoryOrder: CategoryKey[] = ["work", "education", "entrepreneurship", "personal", "volunteer", "life"];
const primaryCategories: CategoryKey[] = ["work", "education"];
const secondaryCategories: CategoryKey[] = ["entrepreneurship", "personal", "volunteer", "life"];

const categoryInfo: Record<CategoryKey, { number: string; titleKey: string; subtitleKey: string; descriptionKey: string }> = {
  work: { number: "01", titleKey: "workTitle", subtitleKey: "workSubtitle", descriptionKey: "categoryWorkDescription" },
  education: { number: "02", titleKey: "educationTitle", subtitleKey: "educationSubtitle", descriptionKey: "categoryEducationDescription" },
  entrepreneurship: { number: "03", titleKey: "entrepreneurshipTitle", subtitleKey: "entrepreneurshipSubtitle", descriptionKey: "categoryEntrepreneurshipDescription" },
  personal: { number: "04", titleKey: "personalTitle", subtitleKey: "personalSubtitle", descriptionKey: "categoryPersonalDescription" },
  volunteer: { number: "05", titleKey: "volunteerTitle", subtitleKey: "volunteerSubtitle", descriptionKey: "categoryVolunteerDescription" },
  life: { number: "06", titleKey: "lifeTitle", subtitleKey: "lifeSubtitle", descriptionKey: "categoryLifeDescription" },
};

function getFilterCategory(category: string, jobId: number): CategoryKey {
  if ([2.5, 3.5, 6].includes(jobId)) return "life";
  if ([4, 9, 10, 11, 15].includes(jobId)) return "education";
  if ([3, 5].includes(jobId)) return "entrepreneurship";
  if ([17].includes(jobId)) return "personal";
  if ([16].includes(jobId)) return "volunteer";

  const value = category.toLowerCase();
  if (value.includes("volunteer") || value.includes("bénévole") || value.includes("freiwill")) return "volunteer";
  if (value.includes("entrepreneur") || value.includes("entrepreneuriat")) return "entrepreneurship";
  if (["training", "education", "formation", "éducation", "ausbildung", "weiterbildung", "orientation", "berufsorientierung"].some(term => value.includes(term))) return "education";
  if (["life", "vie", "leben", "transition", "milestone", "meilenstein"].some(term => value.includes(term))) return "life";
  return "work";
}

function isViewKey(value: string | null): value is ViewKey {
  return value === "all" || value === "work" || value === "education" ||
    value === "entrepreneurship" || value === "personal" || value === "volunteer" || value === "life";
}

export default function JourneySection() {
  const t = useTranslations("journeySection");
  const careerData = useCareerData();
  const [view, setView] = useState<ViewKey>("overview");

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
    if (nextView === "overview") url.searchParams.delete("journey");
    else url.searchParams.set("journey", nextView);
    window.history.pushState({ journey: nextView }, "", url);
    window.scrollTo({ top: document.getElementById("journey")?.offsetTop ?? 0, behavior: "smooth" });
  };

  const prioritizedIds = [15, 16, 14, 17, 13, 18, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3.5, 3, 2.5, 2, 1];
  const orderedCareer = useMemo(
    () => prioritizedIds.map(id => careerData.find(item => item.id === id))
      .filter((item): item is (typeof careerData)[number] => Boolean(item)),
    [careerData]
  );

  const journeyGroups = useMemo(
    () => categoryOrder
      .filter(category => view === "all" || view === category)
      .map(category => ({
        category,
        jobs: orderedCareer.filter(job => getFilterCategory(job.category, job.id) === category),
      }))
      .filter(group => group.jobs.length > 0),
    [orderedCareer, view]
  );

  const categoryCards = categoryOrder.map(category => ({
    category,
    jobs: orderedCareer.filter(job => getFilterCategory(job.category, job.id) === category),
  }));
  const categoryJobs = (category: CategoryKey) => categoryCards.find(item => item.category === category)?.jobs ?? [];

  return (
    <section id="journey" className="bg-black px-6 py-9 text-white md:px-12 md:py-12 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400 md:text-sm">{t("label")}</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">{t("heading")}</h2>
          <p className="mt-2 text-base leading-7 text-zinc-400 md:text-lg">
            {t.rich("intro", { date: chunks => <strong>{chunks}</strong> })}
          </p>
        </div>

        {view === "overview" ? (
          <div>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-violet-400">{t("exploreLabel")}</p>
                <p className="mt-1 text-sm text-zinc-400">{t("exploreDescription")}</p>
              </div>
              <button type="button" onClick={() => navigateTo("all")} className="text-sm font-semibold text-violet-300 transition hover:text-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400">
                {t("viewAllJourney")} <span aria-hidden="true">→</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {primaryCategories.map(category => {
                const info = categoryInfo[category];
                const jobs = categoryJobs(category);
                return (
                  <details key={category} className="group rounded-xl border border-violet-500/25 bg-zinc-900/70 transition-colors open:border-violet-400/60 open:bg-zinc-900">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl p-3.5 transition hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-400 md:p-5 [&::-webkit-details-marker]:hidden">
                      <span className="min-w-0">
                        <span className="block text-[11px] font-bold tracking-[0.22em] text-violet-400">{info.number}</span>
                        <span className="mt-1 block text-base font-bold text-white md:text-lg">{t(info.titleKey)}</span>
                        <span className="mt-1 block text-sm text-zinc-400">{t(info.descriptionKey)}</span>
                        <span className="mt-1.5 block text-xs text-zinc-500">
                          {jobs.length} {jobs.length === 1 ? t("entrySingular") : t("entryPlural")}
                        </span>
                      </span>
                      <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-violet-400/30 text-violet-300 transition group-open:rotate-180 group-open:bg-violet-500/10">
                        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                          <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </summary>
                    <div className="space-y-2.5 border-t border-white/10 p-3">
                      {jobs.map(job => <CareerCard key={job.id} {...job} />)}
                    </div>
                  </details>
                );
              })}
            </div>

            <div className="mt-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">{t("moreCategoriesLabel")}</p>
              <div className="flex flex-wrap gap-2">
                {secondaryCategories.map(category => {
                  const info = categoryInfo[category];
                  const jobs = categoryJobs(category);
                  return (
                    <button key={category} type="button" onClick={() => navigateTo(category)}
                      className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-3.5 py-2 text-sm text-zinc-300 transition hover:border-violet-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400">
                      <span className="text-[10px] font-bold tracking-wider text-violet-400">{info.number}</span>
                      <span>{t(info.titleKey)}</span>
                      <span className="text-xs text-zinc-500">({jobs.length})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <button type="button" onClick={() => navigateTo("overview")} className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition hover:text-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400">
                <span aria-hidden="true">←</span> {t("backToCategories")}
              </button>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                {view === "all" ? t("completeJourney") : t("selectedCategory")}
              </p>
            </div>

            {view === "all" ? (
              <div className="columns-1 gap-8 lg:columns-2">
                {journeyGroups.map(({ category, jobs }) => {
                  const info = categoryInfo[category];
                  return (
                    <section key={category} id={"journey-" + category} className="mb-8 break-inside-avoid align-top">
                      <div className="mb-4 flex items-start gap-3">
                        <span aria-hidden="true" className="mt-1 h-9 w-1 shrink-0 rounded-full bg-gradient-to-b from-violet-400 to-violet-700" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400">{info.number}</p>
                          <h3 className="mt-1 text-xl font-extrabold tracking-tight text-white md:text-2xl">{t(info.titleKey)}</h3>
                          <p className="mt-1 text-sm leading-6 text-zinc-400">{t(info.subtitleKey)}</p>
                        </div>
                      </div>
                      <div className="space-y-3">{jobs.map(job => <CareerCard key={job.id} {...job} />)}</div>
                    </section>
                  );
                })}
              </div>
            ) : (
              journeyGroups.map(({ category, jobs }) => {
                const info = categoryInfo[category];
                return (
                  <section key={category}>
                    <div className="mb-5 flex items-start gap-3">
                      <span aria-hidden="true" className="mt-1 h-9 w-1 shrink-0 rounded-full bg-gradient-to-b from-violet-400 to-violet-700" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-400">{info.number}</p>
                        <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-white md:text-3xl">{t(info.titleKey)}</h3>
                        <p className="mt-1 text-sm leading-6 text-zinc-400 md:text-base">{t(info.subtitleKey)}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                      {jobs.map(job => <CareerCard key={job.id} {...job} />)}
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
