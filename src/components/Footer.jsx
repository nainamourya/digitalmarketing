import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 mt-16">
      <div className="container-layout py-10 grid gap-8 md:grid-cols-4 text-sm">
        <div className="md:col-span-2">
          <p className="font-semibold">NovaPulse Digital</p>
          <p className="mt-2 text-slate-400">
            Performance marketing, creative strategy and analytics for ambitious
            brands that want compounding growth.
          </p>
        </div>
        <div>
          <p className="font-semibold">Pages</p>
          <div className="mt-2 space-y-1 text-slate-400">
            <Link to="/services" className="block hover:text-brand-400">
              Services
            </Link>
            <Link to="/case-studies" className="block hover:text-brand-400">
              Case Studies
            </Link>
            <Link to="/about" className="block hover:text-brand-400">
              About
            </Link>
            <Link to="/blog" className="block hover:text-brand-400">
              Blog
            </Link>
            <Link to="/contact" className="block hover:text-brand-400">
              Contact
            </Link>
          </div>
        </div>
        <div>
          <p className="font-semibold">Stay in the loop</p>
          <p className="mt-2 text-slate-400">
            Monthly digest of growth tactics. No spam.
          </p>
          <form className="mt-3 flex gap-2">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 rounded-full bg-slate-900 border border-slate-700 px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
            <button
              type="submit"
              className="text-xs rounded-full bg-brand-600 px-3 py-2 hover:bg-brand-500"
            >
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="container-layout py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} NovaPulse Digital. All rights reserved.</p>
          <p>Made with care for performance &amp; design.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
