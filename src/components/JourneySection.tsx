"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import CareerCard from "./journey/CareerCard";
import { useCareerData } from "@/data/careerData";

type FilterKey =
  | "all"
  | "work"
  | "education"
  | "entrepreneurship"
  | "personal"
  | "volunteer"
  | "life";

type CategoryKey = Exclude<FilterKey, "all">;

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
  { number: string; titleKey: string; subtitleKey: string }
> = {
  work: { number: "01", titleKey: "workTitle", subtitleKey: "workSubtitle" },
  education: { number: "02", titleKey: "educationTitle", subtitleKey: "educationSubtitle" },
  entrepreneurship: { number: "03", titleKey: "entrepreneurshipTitle", subtitleKey: "entrepreneurshipSubtitle" },
  personal: { number: "04", titleKey: "personalTitle", subtitleKey: "personalSubtitle" },
  volunteer: { number: "05", titleKey: "volunteerTitle", subtitleKey: "volunteerSubtitle" },
  life: { number: "06", titleKey: "lifeTitle", subtitleKey: "lifeSubtitle" },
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

export default function JourneySection() {
  const t = useTranslations("journeySection");
  const careerData = useCareerData();
  const [selectedCategory, setSelectedCategory] = useState<FilterKey>("all");

  // Keep the selected journey section in the URL so browser Back/Forward
  // restores the previous filter instead of losing the visitor's place.
  useEffect(() => {
    const syncFromUrl = () => {
      const value = new URLSearchParams(window.location.search).get("journey");
      const valid: FilterKey[] = [
        "all",
        "work",
        "education",
        "entrepreneurship",
        "personal",
        "volunteer",
        "life",
      ];
      setSelectedCategory(valid.includes(value as FilterKey) ? (value as FilterKey) : "all");
    };

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const selectCategory = (key: FilterKey) => {
    setSelectedCategory(key);

    const url = new URL(window.location.href);
    if (key === "all") {
      url.searchParams.delete("journey");
    } else {
      url.searchParams.set("journey", key);
    }

    window.history.pushState({ journey: key }, "", url);
    window.scrollTo({
      top: document.getElementById("journey")?.offsetTop ?? 0,
      behavior: "smooth",
    });
  };

  // Keep the strongest recruiter-facing records first within each category.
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

  // Group records into a clear 01–06 sequence instead of letting the first
  // record in the data determine which heading appears first.
  const journeyGroups = useMemo(
    () =>
      categoryOrder
        .filter((category) => selectedCategory === "all" || selectedCategory === category)
        .map((category) => ({
          category,
          jobs: orderedCareer.filter(
            (job) => getFilterCategory(job.category, job.id) === category
          ),
        }))
        .filter((group) => group.jobs.length > 0),
    [orderedCareer, selectedCategory]
  );

  const filters: { key: FilterKey; label: string }[] = [
    { key: "all", label: t("filterAll") },
    { key: "work", label: t("filterWork") },
    { key: "education", label: t("filterEducation") },
    { key: "entrepreneurship", label: t("filterEntrepreneurship") },
    { key: "personal", label: t("filterPersonal") },
    { key: "volunteer", label: t("filterVolunteer") },
    { key: "life", label: t("filterLife") },
  ];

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

        <nav
          aria-label={t("filterLabel")}
          className="mb-10 flex flex-wrap justify-center gap-3 md:mb-12"
        >
          {filters.map((item) => {
            const active = selectedCategory === item.key;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => selectCategory(item.key)}
                aria-pressed={active}
                className={[
                  "rounded-full border px-4 py-2 text-sm font-medium transition",
                  active
                    ? "border-violet-400 bg-violet-600/20 text-violet-200"
                    : "border-zinc-700 bg-zinc-900/70 text-zinc-200 hover:border-violet-400 hover:text-violet-300",
                ].join(" ")}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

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
                  <span
                    aria-hidden="true"
                    className="mt-1 h-10 w-1 shrink-0 rounded-full bg-gradient-to-b from-violet-400 to-violet-700"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.28em] text-violet-400">
                      {info.number}
                    </p>
                    <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                      {t(info.titleKey)}
                    </h2>
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-400">
                      {t(info.subtitleKey)}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {jobs.map((job) => (
                    <CareerCard
                      key={job.id}
                      {...job}
                      defaultOpen={job.id === 15 || job.id === 16}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-10 border-t border-zinc-900 pt-8">
          <nav
            aria-label={t("filterLabel")}
            className="flex flex-wrap justify-center gap-3"
          >
            {filters.map((item) => {
              const active = selectedCategory === item.key;

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => selectCategory(item.key)}
                  aria-pressed={active}
                  className={[
                    "rounded-full border px-4 py-2 text-sm font-medium transition",
                    active
                      ? "border-violet-400 bg-violet-600/20 text-violet-200"
                      : "border-zinc-700 bg-zinc-900/70 text-zinc-200 hover:border-violet-400 hover:text-violet-300",
                  ].join(" ")}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: document.getElementById("journey")?.offsetTop ?? 0,
                behavior: "smooth",
              })
            }
            className="text-sm font-semibold text-violet-400 transition hover:text-violet-300"
          >
            ↑ {t("backToJourney")}
          </button>
        </div>
      </div>
    </section>
  );
}
