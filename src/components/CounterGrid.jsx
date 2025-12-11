import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const metrics = [
  { label: "Average decrease in CAC", value: 38, suffix: "%" },
  { label: "Increase in LTV for DTC brands", value: 2.4, suffix: "x" },
  { label: "Experiments run per quarter", value: 80, suffix: "+" },
];

const CounterGrid = () => {
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(".metric-item");

      items.forEach((item) => {
        const numberNode = item.querySelector(".metric-number");
        const target = parseFloat(numberNode.dataset.target || "0");
        const duration = 1.6;

        gsap.fromTo(
          numberNode,
          { innerText: 0 },
          {
            innerText: target,
            duration,
            ease: "power3.out",
            snap: { innerText: 0.1 },
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
            },
            onUpdate: function () {
              const current = parseFloat(numberNode.innerText);
              numberNode.innerText =
                target % 1 === 0 ? Math.round(current) : current.toFixed(1);
            },
          }
        );
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-padding border-b border-slate-800 bg-slate-950">
      <div ref={gridRef} className="container-layout">
        <div className="max-w-xl mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Numbers that matter to your board.
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            No vanity metrics. Every test ladders up to profitability and
            runway.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="metric-item rounded-3xl border border-slate-800 bg-slate-900/80 p-5"
            >
              <p
                className="metric-number text-2xl md:text-3xl font-semibold"
                data-target={m.value}
              >
                0
              </p>
              <p className="text-2xl md:text-3xl font-semibold inline">
                {m.suffix}
              </p>
              <p className="mt-2 text-xs text-slate-400">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CounterGrid;
