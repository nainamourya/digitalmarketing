import React, { useEffect } from "react";

const Contact = () => {
  useEffect(() => {
    document.title = "Contact — NovaPulse Digital";
  }, []);

  return (
    <main className="section-padding">
      <div className="container-layout grid gap-10 md:grid-cols-[1.4fr,1fr] items-start">
        <section>
          <h1 className="text-3xl font-semibold tracking-tight">
            Tell us about your growth goals.
          </h1>
          <p className="mt-3 text-sm text-slate-300">
            Share a bit about your brand, current channels and targets. We will
            respond within 2 business days with next steps and whether we are a
            fit.
          </p>
          <form className="mt-6 space-y-4">
            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Name
              </label>
              <input
                type="text"
                className="w-full rounded-2xl bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-500"
                placeholder="Alex Rivera"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Work email
                </label>
                <input
                  type="email"
                  className="w-full rounded-2xl bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-500"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Website URL
                </label>
                <input
                  type="url"
                  className="w-full rounded-2xl bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-500"
                  placeholder="https://"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Monthly ad spend
              </label>
              <select className="w-full rounded-2xl bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-500">
                <option>Just getting started</option>
                <option>$10k – $50k</option>
                <option>$50k – $150k</option>
                <option>$150k+</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1">
                What are you hoping to achieve?
              </label>
              <textarea
                rows={4}
                className="w-full rounded-2xl bg-slate-900 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-500"
                placeholder="Share targets, challenges and timelines..."
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-2.5 text-sm font-medium hover:bg-brand-500 shadow-lg shadow-brand-600/30"
            >
              Submit inquiry
            </button>
          </form>
        </section>
        <aside className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 text-sm text-slate-300">
          <p className="font-semibold">Typical fit</p>
          <ul className="mt-2 space-y-2 text-xs text-slate-400 list-disc list-inside">
            <li>$30k+ monthly revenue or funding runway</li>
            <li>Clear product-market fit or strong early traction</li>
            <li>Open to bold creative and fast experimentation</li>
          </ul>
          <p className="mt-4 font-semibold">What happens next</p>
          <ol className="mt-2 space-y-2 text-xs text-slate-400 list-decimal list-inside">
            <li>We review your info and analytics.</li>
            <li>We book a 30-minute strategy call.</li>
            <li>
              If there is a fit, we send a detailed growth roadmap and proposal.
            </li>
          </ol>
        </aside>
      </div>
    </main>
  );
};

export default Contact;
