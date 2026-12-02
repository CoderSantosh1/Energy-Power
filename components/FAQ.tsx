"use client";

import Image from "next/image";
import { useState } from "react";
import { site, type IndustrixFaqData } from "@/data/index";
import Icon from "./Icon";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function FAQ() {
  const data: IndustrixFaqData = site.faq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-slate-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow={data.badge} title={data.titlePrefix} highlight={data.titleHighlight} />
        <div className="grid items-start gap-12 lg:grid-cols-5">
          <Reveal from="left" className="lg:col-span-2">
            <div className="img-reveal img-zoom relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl">
              <Image src={data.image.src} alt={data.image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/90 p-5 backdrop-blur">
                <p className="font-display text-lg font-bold text-navy-900">{data.helpCard.title}</p>
                <a href={data.helpCard.href} className="mt-1 inline-flex items-center gap-1 font-semibold text-brand-600">
                  {data.helpCard.linkLabel} <Icon name="arrow" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
          <div className="space-y-4 lg:col-span-3">
            {data.faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.id} delay={i * 80}>
                  <div className={`rounded-2xl bg-white shadow-sm ring-1 transition-all ${isOpen ? "ring-brand-500/50 shadow-lg" : "ring-slate-100"}`}>
                    <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 p-6 text-left" aria-expanded={isOpen}>
                      <span className="font-display text-lg font-bold text-navy-900">{f.question}</span>
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? "rotate-45 bg-brand-500 text-white" : "bg-navy-900/5 text-navy-900"}`}>
                        <Icon name="plus" className="h-5 w-5" />
                      </span>
                    </button>
                    <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <p className="overflow-hidden px-6 text-slate-500">
                        <span className="block pb-6">{f.answer}</span>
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
