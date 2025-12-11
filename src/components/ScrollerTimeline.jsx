import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    title: "Discover",
    text: "Deep research into your audience, competitors and current performance baseline.",
  },
  {
    title: "Design",
    text: "We architect creative, funnels and experiments that align with revenue goals.",
  },
  {
    title: "Deploy",
    text: "Launch campaigns with battle-tested playbooks and clean tracking.",
  },
  {
    title: "Dial In",
    text: "Relentless optimization across ads, landing pages and retention loops.",
  },
];

const ScrollerTimeline = () => {
  const wrapperRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".timeline-card");

      cards.forEach((card, index) => {
        const image = card.querySelector(".timeline-highlight");

        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 40,
          duration: 0.7,
          ease: "power3.out",
        });

        gsap.to(image, {
          scrollTrigger: {
            trigger: card,
            start: "top center",
            end: "bottom center",
            scrub: true,
          },
          scale: 1.05,
          rotate: index % 2 === 0 ? 3 : -3,
        });
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={wrapperRef}
      className="section-padding border-b border-slate-800 bg-slate-950"
    >
      <div className="container-layout">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            How we work
          </p>
          <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight">
            A growth system built to scale with you.
          </h2>
          <p className="mt-3 text-sm text-slate-300">
            Every engagement follows a structured growth program, but we
            customize the playbook to your channel mix, margins and runway.
          </p>
        </div>
        <div className="mt-10 space-y-6">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="timeline-card grid gap-6 md:grid-cols-[1.6fr,1fr] items-center rounded-3xl border border-slate-800 bg-slate-900/70 p-5"
            >
              <div>
                <p className="text-xs text-brand-400 font-semibold">
                  Step {index + 1}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{step.text}</p>
              </div>
              <div className="timeline-highlight relative h-32 md:h-40 rounded-2xl overflow-hidden bg-slate-900">
                <img
                  src={`https://images.pexels.com/photos/${
                    3184 + index
                  }/pexels-photo.jpeg?auto=compress&cs=tinysrgb&w=800`}
                  alt={step.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/60 via-slate-900/20 to-brand-500/30" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScrollerTimeline;
