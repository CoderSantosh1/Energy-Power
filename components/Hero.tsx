import Image from "next/image";
import { site, type IndustrixBannerData } from "@/data/index";
import Icon from "./Icon";

export default function Hero() {
  const data: IndustrixBannerData = site.banner;
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy-950">
      {/* animated SVG background (smoke, twinkling lights, drifting clouds live inside the SVG) */}
      <div className="absolute inset-0 -z-20 animate-ken-burns">
        <Image src={data.image.src} alt={data.image.alt} fill priority className="object-cover object-[70%_center]" />
      </div>
      {/* left navy fade so the headline stays readable, like the design */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-900/80 to-transparent md:via-navy-900/55" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-navy-950/80 to-transparent" />
      {/* decorative diagonal light streaks */}
      <div className="pointer-events-none absolute -left-32 top-0 -z-10 h-full w-[38rem] -skew-x-12 bg-gradient-to-b from-blue-500/20 to-transparent" />
      <div className="pointer-events-none absolute right-10 top-0 -z-10 h-full w-px rotate-[25deg] bg-gradient-to-b from-white/0 via-white/40 to-white/0" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-32 pt-28 lg:px-8">
        <div className="max-w-5xl">
          <h1 className="font-display text-5xl font-black italic leading-[1.32] text-white sm:text-6xl sm:leading-[1.1] lg:text-7xl lg:whitespace-nowrap xl:text-[4.75rem]">
            <span className="block animate-slide-left">{data.titleLine1}</span>
            <span className="block animate-slide-left [animation-delay:200ms]">
              <span className="relative -ml-[0.12em] inline-block bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text pr-[0.18em] pb-[0.14em] pl-[0.12em] -mb-[0.14em] text-transparent">
                {data.titleHighlight}
                <span className="absolute bottom-[0.02em] left-[0.12em] h-[3px] w-20 sm:h-1 sm:w-24 origin-left animate-underline rounded-full bg-brand-500" />
              </span>{" "}
              {data.titleSuffix}
            </span>
          </h1>
          <p className="mt-8 max-w-md animate-fade-up text-lg text-blue-50/90 [animation-delay:500ms] md:text-xl">
            {data.description}
          </p>
          {/* <div className="mt-10 flex animate-fade-up flex-wrap gap-4 [animation-delay:700ms]">
            <a href={data.primaryButton.href} className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-8 py-4 font-bold text-white shadow-xl shadow-brand-600/40 transition-transform hover:-translate-y-1">
              <span className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-white/30" />
              {data.primaryButton.label} <Icon name="arrow" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a href={data.secondaryButton.href} className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 font-bold text-white backdrop-blur-sm transition hover:border-brand-500 hover:text-brand-400">
              {data.secondaryButton.label}
            </a>
          </div> */}
        </div>
      </div>

    </section>
  );
}
