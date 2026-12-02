"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site, type IndustrixGalleryData } from "@/data/index";
import Icon from "./Icon";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const data: IndustrixGalleryData = site.gallery;

export default function Gallery() {
  const [filter, setFilter] = useState(data.categories[0]);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const items = data.items.filter((g) => filter === data.categories[0] || g.category === filter);
  const next = () => setLightbox((i) => (i === null ? i : (i + 1) % items.length));
  const prev = () => setLightbox((i) => (i === null ? i : (i - 1 + items.length) % items.length));

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i! + 1) % items.length);
      if (e.key === "ArrowLeft") setLightbox((i) => (i! - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, items.length]);

  return (
    <section id="gallery" className="bg-slate-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow={data.badge} title={data.titlePrefix} highlight={data.titleHighlight} text={data.description} />

        <div className="grid auto-rows-[220px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((g, i) => (
            <button
              key={g.id + filter}
              onClick={() => setLightbox(i)}
              style={{ animationDelay: `${i * 80}ms` }}
              className={`group relative animate-fade-up overflow-hidden rounded-3xl text-left ${i === 0 ? "sm:col-span-2 sm:row-span-2" : ""}`}
            >
              <Image src={g.src} alt={g.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-3 p-6 transition-transform duration-500 group-hover:translate-y-0">
                <span className="text-xs font-bold tracking-widest text-brand-400 uppercase">{g.category}</span>
                <h3 className="font-display text-xl font-bold text-white">{g.title}</h3>
              </div>
              {/* <span className="absolute right-5 top-5 grid h-11 w-11 scale-0 place-items-center rounded-full bg-brand-500 text-white transition-transform duration-500 group-hover:scale-100">
                <Icon name="plus" className="h-5 w-5" />
              </span> */}
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && items[lightbox] && (
        <div className="fixed inset-0 z-[60] grid animate-fade-in place-items-center bg-navy-950/90 p-5 backdrop-blur" onClick={() => setLightbox(null)}>
          <div className="relative w-full max-w-5xl animate-fade-up" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:aspect-[16/9]">
              <Image key={items[lightbox].src} src={items[lightbox].src} alt={items[lightbox].title} fill className="animate-fade-in object-cover" />
            </div>

            {/* previous / next arrows */}
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy-900 shadow-lg transition hover:scale-110 hover:bg-brand-500 hover:text-white md:-left-6 md:h-10 md:w-10"
            >
              <Icon name="chevron-left" className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy-900 shadow-lg transition hover:scale-110 hover:bg-brand-500 hover:text-white md:-right-6 md:h-10 md:w-10"
            >
              <Icon name="chevron-right" className="h-6 w-6" />
            </button>

            
            <button onClick={() => setLightbox(null)} className="absolute -top-4 -right-4 grid h-11 w-11 place-items-center rounded-full bg-brand-500 text-white" aria-label="Close">
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
