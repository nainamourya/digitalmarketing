import React, { useEffect } from "react";

const caseStudies = [
  {
    title: "Scaling DTC skincare from 0 → $450k / month",
    badge: "DTC • Skincare",
    result: "+312% revenue in 6 months",
  },
  {
    title: "Tripling demo volume for B2B SaaS",
    badge: "B2B • SaaS",
    result: "3.4x pipeline in 4 months",
  },
  {
    title: "Global launch for creator education brand",
    badge: "Info • Creator",
    result: "7-figure launch with 5.8x ROAS",
  },
];

const CaseStudies = () => {
  useEffect(() => {
    document.title = "Case Studies — NovaPulse Digital";
  }, []);

  return (
    <main className="section-padding">
      <div className="container-layout">
        <header className="max-w-xl">
          <h1 className="text-3xl font-semibold tracking-tight">
            Case studies
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            A sample of brands we have helped scale across e‑commerce, SaaS and
            education. Each engagement blends strong creative with ruthless
            performance discipline.
          </p>
        </header>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          {caseStudies.map((cs) => (
            <article
              key={cs.title}
              className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 flex flex-col justify-between"
            >
              <div>
                <p className="inline-flex rounded-full bg-slate-800 px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-slate-300">
                  {cs.badge}
                </p>
                <h2 className="mt-3 text-lg font-semibold">{cs.title}</h2>
              </div>
              <p className="mt-4 text-sm text-emerald-400 font-medium">
                {cs.result}
              </p>
              <button className="mt-4 text-xs text-brand-300 hover:text-brand-200">
                View full breakdown →
              </button>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
};

export default CaseStudies;
