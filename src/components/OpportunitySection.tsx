"use client";

import { useTranslations } from "next-intl";

const services = ["reporting", "data", "operations", "digital"];

export default function OpportunitySection() {
  const t = useTranslations("opportunities");

  return (
    <section className="bg-zinc-950 px-6 py-10 text-white md:px-12 md:py-14 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400 md:text-sm">{t("label")}</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">{t("heading")}</h2>
          <p className="mt-3 text-base leading-7 text-zinc-400 md:text-lg">{t("intro")}</p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <article key={service} className="rounded-xl border border-white/10 bg-black/40 p-4 transition hover:border-violet-500/50">
              <p className="text-xs font-bold tracking-[0.22em] text-violet-400">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-base font-bold md:text-lg">{t(service + ".title")}</h3>
              <p className="mt-1.5 line-clamp-3 text-sm leading-5 text-zinc-400">{t(service + ".description")}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 text-center">
          <a href="#contact" className="inline-flex rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500">{t("cta")}</a>
        </div>
      </div>
    </section>
  );
}
