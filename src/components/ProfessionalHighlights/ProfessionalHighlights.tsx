"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

type ProjectItem = { key: string; slug: string; technologies: string[] };

const dataProjects: ProjectItem[] = [
  { key: "bicycle", slug: "bicycle-parking-analysis", technologies: ["Python", "Pandas", "GeoPandas", "Folium", "Matplotlib"] },
  { key: "developerEmployment", slug: "developer-employment-and-salary-analysis", technologies: ["Power BI", "Data Analysis", "Data Visualisation"] },
  { key: "juniorDataAnalyst", slug: "junior-data-analyst-job-market-analysis", technologies: ["Python", "Data Analysis", "Job-Market Analysis"] },
];

const personalProjects: ProjectItem[] = [
  { key: "lavenderFinds", slug: "lavender-finds", technologies: ["Operations", "Inventory", "Dashboard", "Supabase", "AI-assisted development"] },
  { key: "portfolio", slug: "professional-platform", technologies: ["Digital project", "Next.js", "TypeScript", "AI-assisted development"] },
];

export default function ProfessionalHighlights() {
  const t = useTranslations("highlights");

  const renderGroup = (title: string, description: string, projects: ProjectItem[], badge: string) => (
    <div className="mb-7 last:mb-0">
      <div className="mb-3 max-w-3xl">
        <h3 className="text-xl font-bold text-white md:text-2xl">{title}</h3>
        <p className="mt-1.5 text-sm leading-6 text-zinc-500">{description}</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <article key={project.key} className="group flex h-full flex-col rounded-xl border border-zinc-800 bg-zinc-950/80 p-4 transition duration-300 hover:border-violet-500/60">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold tracking-[0.22em] text-violet-400">{String(index + 1).padStart(2, "0")}</span>
              <span className="rounded-full border border-zinc-800 px-2.5 py-1 text-[10px] uppercase tracking-wider text-zinc-500">{badge}</span>
            </div>
            <h4 className="mt-3 line-clamp-2 min-h-[3rem] text-base font-bold leading-snug text-white md:text-lg">{t(project.key + ".title")}</h4>
            <p className="mt-2 line-clamp-3 min-h-[3.75rem] text-sm leading-5 text-zinc-400">{t(project.key + ".description")}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.technologies.map(technology => (
                <span key={technology} className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-[11px] text-zinc-300">{technology}</span>
              ))}
            </div>
            <Link href={"/projects/" + project.slug} className="mt-4 inline-flex text-sm font-semibold text-violet-400 transition hover:text-violet-300">
              {t("viewCaseStudy")} →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );

  return (
    <section id="portfolio" className="w-full bg-black py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-7 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400 md:text-sm">{t("label")}</p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">{t("heading")}</h2>
          <p className="mt-3 text-base leading-7 text-gray-400 md:text-lg">{t("subheading")}</p>
        </div>
        {renderGroup(t("dataGroupTitle"), t("dataGroupDescription"), dataProjects, t("caseStudy"))}
        {renderGroup(t("personalGroupTitle"), t("personalGroupDescription"), personalProjects, t("personalProject"))}
        <div className="mt-6 rounded-xl border border-violet-500/15 bg-violet-500/5 px-5 py-4">
          <p className="text-sm leading-6 text-zinc-400">{t("aiDisclosure")}</p>
        </div>
      </div>
    </section>
  );
}
