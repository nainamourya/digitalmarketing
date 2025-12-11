import React, { useEffect } from "react";

const About = () => {
  useEffect(() => {
    document.title = "About — NovaPulse Digital";
  }, []);

  return (
    <main className="section-padding">
      <div className="container-layout grid gap-10 md:grid-cols-[1.4fr,1fr] items-start">
        <section>
          <h1 className="text-3xl font-semibold tracking-tight">
            A team obsessed with your growth graph.
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            NovaPulse Digital was founded by performance marketers and
            full-stack operators who have scaled DTC and SaaS brands from first
            dollar to eight figures in ARR. We understand the tradeoffs between
            speed and signal because we have been in your seat.
          </p>
          <p className="mt-3 text-sm text-slate-300">
            You get a dedicated pod of specialists across strategy, media
            buying, creative and analytics — all speaking the same language and
            accountable to the same number: profitable growth.
          </p>
        </section>
        <aside className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Snapshot
          </p>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">Founded</dt>
              <dd>2021</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">Core team</dt>
              <dd>9 growth specialists</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">Locations</dt>
              <dd>Remote-first, global</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-400">Verticals</dt>
              <dd>DTC, SaaS, marketplaces</dd>
            </div>
          </dl>
          <div className="mt-4 h-32 rounded-2xl overflow-hidden bg-slate-900">
            <img
              src="https://images.pexels.com/photos/1181352/pexels-photo-1181352.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Team collaborating in a digital marketing war room"
              className="h-full w-full object-cover"
            />
          </div>
        </aside>
      </div>
    </main>
  );
};

export default About;
