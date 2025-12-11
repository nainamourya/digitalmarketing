import React, { useEffect } from "react";

const services = [
  {
    name: "Performance Paid Media",
    description:
      "Meta, Google and TikTok campaigns engineered for profitable scale with real-time creative iteration.",
  },
  {
    name: "Search & Content",
    description:
      "Technical SEO, content strategy and editorial production that compounds your organic traffic.",
  },
  {
    name: "Conversion Design",
    description:
      "Landing pages and funnels designed to turn strangers into high-intent customers.",
  },
  {
    name: "Lifecycle & Retention",
    description:
      "Email, SMS and CRM journeys that increase order frequency and lifetime value.",
  },
];

const Services = () => {
  useEffect(() => {
    document.title = "Services — NovaPulse Digital";
  }, []);

  return (
    <main className="section-padding">
      <div className="container-layout">
        <header className="max-w-xl">
          <h1 className="text-3xl font-semibold tracking-tight">Services</h1>
          <p className="mt-3 text-sm text-slate-300">
            Plug in a full-stack growth team without hiring four different
            agencies. We design and execute campaigns across the entire
            acquisition funnel.
          </p>
        </header>

        <section className="mt-10 grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.name}
              className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5"
            >
              <h2 className="text-lg font-semibold">{s.name}</h2>
              <p className="mt-2 text-sm text-slate-300">{s.description}</p>
              <ul className="mt-3 text-xs text-slate-400 list-disc list-inside space-y-1">
                <li>Strategy &amp; planning</li>
                <li>Execution &amp; creative</li>
                <li>Reporting &amp; experimentation</li>
              </ul>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
};

export default Services;
