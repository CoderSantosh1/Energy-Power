"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site, type IndustrixTestimonialData } from "@/data/index";
import Icon from "./Icon";
import Reveal from "./Reveal";

const data: IndustrixTestimonialData = site.testimonial;
const { testimonials, images: testimonialImages } = data;
const n = testimonials.length;

export default function Testimonials() {
  const [index, setIndex] = useState(1); // middle card active first, like the design
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const next = () => setIndex((i) => (i + 1) % n);
  const prev = () => setIndex((i) => (i - 1 + n) % n);

  // autoplay every 5s, paused while hovering
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % n), 5000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section id="testimonial" className="relative isolate overflow-hidden bg-gradient-to-b from-[#eaf1fb] via-[#f4f8fd] to-white pt-24 pb-44">
      {/* ---------- background layers (all local images) ---------- */}
      <div
        className="absolute top-0 right-0 -z-10 h-[78%] w-full animate-fade-in md:w-[62%]"
        style={{
          maskImage: "linear-gradient(to left, #000 35%, transparent 95%)",
          WebkitMaskImage: "linear-gradient(to left, #000 35%, transparent 95%)",
        }}
      >
        <Image src={testimonialImages.background} alt="" fill className="object-cover object-left-bottom opacity-90" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-white/30 to-white/80" />
      {/* soft diagonal light streaks */}
      <div className="pointer-events-none absolute -top-40 -left-40 -z-10 h-[40rem] w-[40rem] rounded-full border-[60px] border-white/60 blur-sm" />
      <div className="pointer-events-none absolute bottom-0 left-0 -z-10 w-[45%] max-w-xl opacity-30">
        <Image src={testimonialImages.skyline} alt="" width={640} height={420} className="h-auto w-full" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 md:h-56">
        <Image src={testimonialImages.wave} alt="" fill className="object-fill" />
      </div>

      <div className="mx-auto max-w-[92rem] px-5 lg:px-8">
        {/* ---------- heading ---------- */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-3 font-display text-xl font-bold text-brand-500 md:text-2xl">
            <span className="h-[3px] w-12 rounded-full bg-brand-500" />
            {data.badge}
          </span>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-navy-900 md:text-6xl">
            {data.titlePrefix} <span className="text-brand-500">{data.titleHighlight}</span> {data.titleSuffix}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base text-slate-600 md:text-lg">
            {data.description}
          </p>
        </Reveal>

        {/* ---------- carousel ---------- */}
        <Reveal from="zoom" delay={150} className="relative mt-14">
          {/* wrapper: arrows sit in the side padding, outside the cards */}
          <div className="relative">
          <div
            className="relative grid md:px-16 lg:px-20 px-10"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
              touchX.current = null;
            }}
          >
            {testimonials.map((t, i) => {
              // position relative to the active card: -1 left, 0 centre, 1 right, others hidden
              let pos = (i - index + n) % n;
              if (pos > n / 2) pos -= n;
              const active = pos === 0;
              const visible = Math.abs(pos) <= 1;

              return (
                <article
                  key={t.id}
                  onClick={() => !active && setIndex(i)}
                  aria-hidden={!visible}
                  style={{
                    gridArea: "1 / 1",
                    // same layout for every card; the centre one is only slightly scaled, never taller
                    transform: `translateX(${pos * 104}%) scale(${active ? 1.05 : 0.95})`,
                    opacity: visible ? 1 : 0,
                    zIndex: active ? 20 : visible ? 10 : 0,
                  }}
                  className={`mx-auto flex w-full max-w-md flex-col self-stretch rounded-[1.75rem] bg-white/95 p-6 backdrop-blur transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:w-[33%] md:max-w-none lg:p-7 ${
                    active
                      ? "border-2 border-brand-500 shadow-2xl shadow-brand-500/20"
                      : `border border-white shadow-xl shadow-navy-900/10 ${visible ? "max-md:opacity-0! cursor-pointer" : "pointer-events-none"}`
                  }`}
                >
                  <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start ">
                    <div className={`relative shrink-0 overflow-hidden rounded-full ring-4 ring-white transition-all duration-700 h-24 w-24 lg:h-28 lg:w-28`}>
                      <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                    </div>
                    <div className="relative w-full flex-1 pt-7 max-sm:text-center">
                      <span className="absolute top-0 right-0 font-display text-5xl leading-none font-black text-brand-500">&rdquo;</span>
                      <blockquote className="text-sm leading-relaxed text-navy-900 lg:text-[15px]">
                        &ldquo;{t.text}&rdquo;
                      </blockquote>
                    </div>
                  </div>
                  <span className="block pt-5" />
                  <span className={`mt-auto block h-[2px] w-24 origin-left rounded-full bg-brand-500 transition-transform duration-700 ${active ? "scale-x-100" : "scale-x-75"}`} />
                  <div className="mt-4 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-navy-900">{t.name}</h3>
                      <p className="text-sm text-slate-600">{t.role}</p>
                    </div>
                    <div className="flex shrink-0 gap-0.5 text-brand-500" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: t.rating }).map((_, s) => (
                        <svg key={s} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9Z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* arrows */}
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="absolute top-1/2 left-0 z-30 hidden h-5 w-5 -translate-y-1/2 place-items-center rounded-full bg-white text-navy-900 shadow-xl shadow-navy-900/15 transition hover:scale-110 hover:bg-brand-500 hover:text-white md:grid lg:h-10 lg:w-10"
          >
            <Icon name="chevron-left" className="h-6 w-6 md:h-5 md:w-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="absolute top-1/2 right-0 z-30 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-navy-900 shadow-xl shadow-navy-900/15 transition hover:scale-110 hover:bg-brand-500 hover:text-white md:grid lg:h-10 lg:w-10"
          >
            <Icon name="chevron-right" className="h-6 w-6 md:h-5 md:w-5" />
          </button>

          </div>

          {/* dots (+ arrows on mobile, below the card) */}
          <div className="mt-12 flex items-center justify-center gap-3">
            <button onClick={prev} aria-label="Previous testimonial" className="mr-3 grid h-11 w-11 place-items-center rounded-full bg-white text-navy-900 shadow-lg md:hidden">
              <Icon name="chevron-left" className="h-5 w-5" />
            </button>
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                className={`h-3.5 rounded-full transition-all duration-500 ${i === index ? "w-3.5 scale-125 bg-brand-500" : "w-3.5 bg-slate-300 hover:bg-navy-700"}`}
              />
            ))}
            <button onClick={next} aria-label="Next testimonial" className="ml-3 grid h-11 w-11 place-items-center rounded-full bg-white text-navy-900 shadow-lg md:hidden">
              <Icon name="chevron-right" className="h-5 w-5" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
