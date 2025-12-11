import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { gsap } from "gsap";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

const serviceDropdown = [
  "SEO & Content Marketing",
  "Paid Ads & Performance",
  "Social Media Strategy",
  "Conversion Rate Optimization",
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    gsap.from(".nav-logo", {
      opacity: 0,
      y: -20,
      duration: 0.7,
      ease: "power3.out",
    });
    gsap.from(".nav-item", {
      opacity: 0,
      y: -20,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.08,
      delay: 0.1,
    });
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur border-b border-slate-800">
      <nav className="container-layout flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-2 nav-logo">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center font-bold text-lg">
            N
          </div>
          <div className="leading-tight">
            <p className="font-semibold tracking-tight">NovaPulse</p>
            <p className="text-xs text-slate-400">Digital Agency</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-4 text-sm">
            {navLinks.map((link, idx) => {
              if (link.label === "Services") {
                return (
                  <li
                    key={link.to}
                    className="relative nav-item"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button className="inline-flex items-center gap-1 hover:text-brand-400 transition text-sm">
                      {link.label}
                      <span className="text-xs">▾</span>
                    </button>
                    {servicesOpen && (
                      <div className="absolute left-0 mt-2 w-64 rounded-xl border border-slate-800 bg-slate-900/95 shadow-xl py-2">
                        {serviceDropdown.map((item) => (
                          <button
                            key={item}
                            className="w-full text-left px-4 py-2 text-xs hover:bg-slate-800/80 text-slate-200"
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={link.to} className="nav-item">
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `text-sm hover:text-brand-400 transition ${
                        isActive ? "text-brand-400" : "text-slate-200"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
          <Link
            to="/contact"
            className="nav-item text-sm rounded-full border border-brand-500/60 bg-brand-600/80 px-4 py-2 hover:bg-brand-500 transition shadow-md shadow-brand-500/30"
          >
            Get Proposal
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-700"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span className="text-xl">{isOpen ? "×" : "☰"}</span>
        </button>
      </nav>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950/95">
          <div className="container-layout py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block text-sm py-1 ${
                    isActive ? "text-brand-400" : "text-slate-200"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <details className="text-sm">
              <summary className="cursor-pointer text-slate-200">
                Services
              </summary>
              <div className="mt-2 space-y-1 pl-3">
                {serviceDropdown.map((item) => (
                  <p key={item} className="text-xs text-slate-400">
                    {item}
                  </p>
                ))}
              </div>
            </details>

            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 text-sm rounded-full border border-brand-500/60 bg-brand-600/80 px-4 py-2 text-center hover:bg-brand-500 transition"
            >
              Get Proposal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
