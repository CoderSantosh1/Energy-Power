"use client";

import Image from "next/image";
import { useState } from "react";
import { faqs } from "@/data/site";
import Icon from "./Icon";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="FAQ" title="Frequently Asked" highlight="Questions" />
        <div className="grid items-start gap-12 lg:grid-cols-5">
          <Reveal from="left" className="lg:col-span-2">
            <div className="relative overflow-hidden rounded-3xl shadow-xl">
              <Image src="/images/gallery-wind-farm.svg" alt="Wind turbines at sunset" width={800} height={600} className="h-auto w-full" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/90 p-5 backdrop-blur">
                <p className="font-display text-lg font-bold text-navy-900">Still have questions?</p>
                <a href="#contact" className="mt-1 inline-flex items-center gap-1 font-semibold text-brand-600">
                  Talk to an engineer <Icon name="arrow" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
          <div className="space-y-4 lg:col-span-3">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={i * 80}>
                  <div className={`rounded-2xl bg-white shadow-sm ring-1 transition-all ${isOpen ? "ring-brand-500/50 shadow-lg" : "ring-slate-100"}`}>
                    <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 p-6 text-left" aria-expanded={isOpen}>
                      <span className="font-display text-lg font-bold text-navy-900">{f.q}</span>
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? "rotate-45 bg-brand-500 text-white" : "bg-navy-900/5 text-navy-900"}`}>
                        <Icon name="plus" className="h-5 w-5" />
                      </span>
                    </button>
                    <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <p className="overflow-hidden px-6 text-slate-500">
                        <span className="block pb-6">{f.a}</span>
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
