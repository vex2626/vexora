"use client";

import { useEffect, useState } from "react";
import { navLinks } from "../lib/data";
import Button from "./Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 transition duration-500 sm:px-6">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-5 rounded-full border px-5 py-3 backdrop-blur-2xl transition duration-500 sm:px-6 ${
          scrolled
            ? "border-cyan-200/20 bg-[#08050d]/76 shadow-[0_24px_80px_rgba(0,0,0,0.34),0_0_70px_rgba(34,211,238,0.12)]"
            : "border-white/10 bg-white/[0.035] shadow-[0_18px_70px_rgba(0,0,0,0.16)]"
        }`}>
        <a href="/" className="text-base font-semibold tracking-[0.24em] text-white transition hover:text-cyan-100">
          Vex<span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">o</span>ra
        </a>

        <nav className="hidden gap-6 text-sm font-medium text-slate-300 md:flex lg:gap-8">
          {navLinks.map((link) => {
            const href = link.href.startsWith('#') ? `/${link.href}` : link.href;
            return (
              <a
                key={link.href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="group relative transition duration-300 hover:text-cyan-100"
              >
                <span className="relative z-10">{link.label}</span>
                <span className="absolute inset-x-0 -bottom-2 h-px origin-left scale-x-0 bg-gradient-to-r from-violet-400 to-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.55)] transition duration-300 group-hover:scale-x-100" />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="outline" href="/#contact" className="hidden px-5 py-2.5 hover:scale-[1.02] hover:shadow-[0_20px_60px_rgba(34,211,238,0.18)] md:inline-flex">
            Contact
          </Button>
          <button type="button" className="grid size-10 place-items-center rounded-full border border-white/15 text-white md:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <span className="text-xl leading-none">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </div>
      {menuOpen && <nav className="mx-auto mt-2 flex max-w-7xl flex-col gap-1 rounded-3xl border border-white/10 bg-[#100c19]/95 p-3 text-sm text-slate-200 shadow-2xl backdrop-blur-2xl md:hidden">
        {navLinks.map((link) => <a key={link.href} href={link.href.startsWith("#") ? `/${link.href}` : link.href} onClick={() => setMenuOpen(false)} className="rounded-2xl px-4 py-3 transition hover:bg-violet-400/10 hover:text-cyan-200">{link.label}</a>)}
        <a href="/#contact" onClick={() => setMenuOpen(false)} className="rounded-2xl px-4 py-3 text-cyan-200 transition hover:bg-cyan-400/10">Contact</a>
      </nav>}
    </header>
  );
}
