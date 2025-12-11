import React, { useEffect } from "react";

const posts = [
  {
    title: "Creative testing frameworks that actually scale",
    tag: "Meta Ads",
  },
  {
    title: "How to structure landing pages for conversion",
    tag: "CRO",
  },
  {
    title: "Attribution in 2025: what still works",
    tag: "Analytics",
  },
];

const Blog = () => {
  useEffect(() => {
    document.title = "Insights & Playbooks — NovaPulse Digital";
  }, []);

  return (
    <main className="section-padding">
      <div className="container-layout">
        <header className="max-w-xl">
          <h1 className="text-3xl font-semibold tracking-tight">
            Insights &amp; playbooks
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            Essays, breakdowns and templates from our team on performance
            creative, acquisition and retention.
          </p>
        </header>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.title}
              className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 flex flex-col justify-between"
            >
              <p className="text-xs text-brand-300">{post.tag}</p>
              <h2 className="mt-2 text-lg font-semibold">{post.title}</h2>
              <p className="mt-3 text-xs text-slate-400">
                7-minute read · Frameworks, examples and templates you can plug
                into your next launch.
              </p>
              <button className="mt-4 text-xs text-brand-300 hover:text-brand-200">
                Read article →
              </button>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
};

export default Blog;
