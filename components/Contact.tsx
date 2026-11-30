"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Contact() {
  const [sent, setSent] = useState(false);

  // Front-end only: wire this to your API / email service.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="relative isolate overflow-hidden py-24">
      <Image src="/images/gallery-refinery.svg" alt="" fill className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-900/95 to-navy-900/70" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal from="left">
          <span className="text-xs font-bold tracking-[0.2em] text-brand-400 uppercase">Get a Quote</span>
          <h2 className="mt-3 font-display text-4xl font-extrabold text-white italic md:text-5xl">
            Let&apos;s power your <span className="text-brand-500">next project</span>
          </h2>
          <p className="mt-5 max-w-md text-lg text-blue-100/80">Tell us what you&apos;re building. Our engineers reply with a scoped proposal within 48 hours.</p>
          <ul className="mt-8 space-y-4 text-white">
            <li className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-brand-400"><Icon name="phone" className="h-5 w-5" /></span>+1 000000</li>
            <li className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-brand-400"><Icon name="mail" className="h-5 w-5" /></span>info@xyz.com</li>
            <li className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-brand-400"><Icon name="pin" className="h-5 w-5" /></span>123 Main Street, Apt 5B, USA</li>
          </ul>
        </Reveal>

        <Reveal from="right">
          <form onSubmit={onSubmit} className="rounded-3xl bg-white p-8 shadow-2xl md:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <input required name="name" placeholder="Full name" className="rounded-xl border border-slate-200 px-4 py-3.5 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15" />
              <input required type="email" name="email" placeholder="Email address" className="rounded-xl border border-slate-200 px-4 py-3.5 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15" />
              <input name="phone" placeholder="Phone" className="rounded-xl border border-slate-200 px-4 py-3.5 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15" />
              <select name="service" defaultValue="" className="rounded-xl border border-slate-200 px-4 py-3.5 text-slate-500 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15">
                <option value="" disabled>Select service</option>
                <option>Power Generation</option>
                <option>Solar Energy</option>
                <option>Wind Power</option>
                <option>Oil &amp; Gas</option>
                <option>Transmission</option>
                <option>Maintenance</option>
              </select>
              <textarea name="message" rows={4} placeholder="Project details" className="rounded-xl border border-slate-200 px-4 py-3.5 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 sm:col-span-2" />
            </div>
            <button className="group relative mt-6 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-500 to-brand-600 py-4 font-bold text-white shadow-lg shadow-brand-600/40 transition hover:-translate-y-0.5">
              <span className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-white/30" />
              Send Request <Icon name="arrow" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
            {sent && <p className="mt-4 animate-fade-up text-center font-semibold text-emerald-600">Thanks! We&apos;ll get back to you within 48 hours.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
