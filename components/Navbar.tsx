"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site, type IndustrixHeaderData } from "@/data/index";
import Icon from "./Icon";

const data: IndustrixHeaderData = site.navbar;
const brand = site.brand;
const navLinks = data.navItems;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // highlight the nav link of the section currently in view
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    // also watch #contact so FAQ is no longer highlighted once "Get a Quote" is in view
    [...navLinks.map((l) => l.href), data.cta.href].forEach((href) => {
      const el = document.querySelector(href);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-navy-900/90 py-3 shadow-xl shadow-navy-950/30 backdrop-blur-md" : "py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl animate-fade-in items-center justify-between px-5 lg:px-8">
        <a href="#home" className="group flex items-center gap-2.5">
          <Image src={data.logo.src} alt={data.logo.alt} width={48} height={48} className="h-11 w-11 transition-transform duration-500 group-hover:scale-110" priority />
          <span className="leading-tight">
            <span className="block font-display text-2xl font-extrabold italic text-white">{brand.name}</span>
            <span className="block text-[11px] tracking-wide text-blue-100/80">{brand.tagline}</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={l.href}
                className={`relative px-4 py-2 text-[15px] font-semibold transition-colors ${
                  active === l.href ? "text-brand-500" : "text-white hover:text-brand-400"
                }`}
              >
                {l.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-brand-500 transition-transform duration-300 ${
                    active === l.href ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <a
          href={data.cta.href}
          onClick={() => setActive(data.cta.href)}
          className={`group relative hidden items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/40 transition-transform hover:-translate-y-0.5 lg:inline-flex ${
            active === data.cta.href ? "ring-2 ring-white/70 ring-offset-2 ring-offset-navy-900" : ""
          }`}
        >
          <span className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-white/30" />
          {data.cta.label}
          <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>

        <button onClick={() => setOpen(!open)} className="rounded-lg p-2 text-white lg:hidden" aria-label="Toggle menu">
          <Icon name={open ? "close" : "menu"} className="h-7 w-7" />
        </button>
      </nav>

      {/* mobile menu */}
      <div className={`overflow-hidden transition-all duration-500 lg:hidden ${open ? "max-h-[480px]" : "max-h-0"}`}>
        <ul className="mx-5 mt-3 space-y-1 rounded-2xl bg-navy-900/95 p-4 backdrop-blur">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a onClick={() => setOpen(false)} href={l.href} className={`block rounded-lg px-4 py-3 font-semibold ${active === l.href ? "bg-white/10 text-brand-500" : "text-white"}`}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a onClick={() => { setOpen(false); setActive(data.cta.href); }} href={data.cta.href} className="mt-2 block rounded-full bg-brand-500 px-4 py-3 text-center font-bold text-white">
              {data.cta.label} →
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
