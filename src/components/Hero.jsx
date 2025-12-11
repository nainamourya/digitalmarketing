import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".hero-badge", {
        opacity: 0,
        y: -10,
        duration: 0.5,
        ease: "power3.out",
      })
        .from(
          ".hero-heading",
          { opacity: 0, y: 30, duration: 0.7, ease: "power3.out" },
          "-=0.2"
        )
        .from(
          ".hero-subheading",
          { opacity: 0, y: 20, duration: 0.6, ease: "power3.out" },
          "-=0.3"
        )
        .from(
          ".hero-cta",
          {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.1,
          },
          "-=0.3"
        )
        .from(
          ".hero-card",
          {
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.3"
        );

      // stats scroll animation
      if (statsRef.current) {
        gsap.from(statsRef.current.querySelectorAll(".stat-item"), {
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
          },
          opacity: 0,
          y: 30,
          stagger: 0.15,
          duration: 0.6,
          ease: "power3.out",
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="section-padding border-b border-slate-800 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900"
    >
      <div className="container-layout grid gap-12 md:grid-cols-[1.4fr,1fr] items-center">
        <div>
          <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-slate-900/70 px-3 py-1 text-xs text-slate-300 mb-4">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Booked out 3 months in advance</span>
          </div>
          <h1 className="hero-heading text-3xl md:text-5xl font-semibold tracking-tight">
            Turn clicks into{" "}
            <span className="bg-gradient-to-r from-brand-400 to-emerald-400 bg-clip-text text-transparent">
              compounding revenue
            </span>
            .
          </h1>
          <p className="hero-subheading mt-4 text-sm md:text-base text-slate-300 max-w-xl">
            NovaPulse Digital combines performance marketing, conversion
            strategy and obsessive experimentation to unlock new growth for your
            brand.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="hero-cta inline-flex items-center justify-center rounded-full bg-brand-600 px-5 py-2.5 text-sm font-medium hover:bg-brand-500 shadow-lg shadow-brand-600/30"
            >
              Request a growth audit
            </Link>
            <Link
              to="/case-studies"
              className="hero-cta inline-flex items-center justify-center rounded-full border border-slate-700 px-5 py-2.5 text-sm hover:border-brand-500 hover:text-brand-300"
            >
              View case studies
            </Link>
          </div>
          <div ref={statsRef} className="mt-8 grid grid-cols-3 gap-4 max-w-md">
            {[
              { label: "Ad spend managed", value: "$3.2M+" },
              { label: "Average ROAS", value: "4.6x" },
              { label: "Client retention", value: "18 mo" },
            ].map((item) => (
              <div
                key={item.label}
                className="stat-item rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-3"
              >
                <p className="text-sm font-semibold">{item.value}</p>
                <p className="mt-1 text-[0.7rem] text-slate-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* right visual */}
        <div className="hero-card relative">
          <div className="absolute -top-6 -left-8 h-28 w-28 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-emerald-400/10 blur-3xl" />
          <div className="relative rounded-3xl border border-slate-800 bg-slate-900/70 p-4 shadow-2xl">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
              <p className="font-medium text-slate-200">
                Live Campaign Performance
              </p>
              <p>Last 30 days</p>
            </div>
            <div className="h-32 rounded-2xl bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-700 flex items-end gap-1 p-3 overflow-hidden">
              {[40, 65, 50, 90, 120, 110, 150, 130].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-full bg-brand-500/80"
                  style={{ height: `${h / 2}px` }}
                />
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
                <p className="text-slate-400">Cost per acquisition</p>
                <p className="mt-1 text-sm font-semibold">$18.40</p>
                <p className="mt-1 text-[0.7rem] text-emerald-400">
                  ↓ 32% vs last month
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
                <p className="text-slate-400">Experiment velocity</p>
                <p className="mt-1 text-sm font-semibold">27 tests / month</p>
                <p className="mt-1 text-[0.7rem] text-slate-400">
                  Creative, landing pages &amp; audience
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
