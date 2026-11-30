import Image from "next/image";
import { images } from "@/data/site";
import Icon from "./Icon";

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy-950">
      {/* animated SVG background (smoke, twinkling lights, drifting clouds live inside the SVG) */}
      <div className="absolute inset-0 -z-20 animate-ken-burns">
        <Image src={images.hero} alt="Power plant and transmission towers at sunset" fill priority className="object-cover object-[70%_center]" />
      </div>
      {/* left navy fade so the headline stays readable, like the design */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-900/80 to-transparent md:via-navy-900/55" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-navy-950/80 to-transparent" />
      {/* decorative diagonal light streaks */}
      <div className="pointer-events-none absolute -left-32 top-0 -z-10 h-full w-[38rem] -skew-x-12 bg-gradient-to-b from-blue-500/20 to-transparent" />
      <div className="pointer-events-none absolute right-10 top-0 -z-10 h-full w-px rotate-[25deg] bg-gradient-to-b from-white/0 via-white/40 to-white/0" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-40 pt-32 lg:px-8">
        <div className="max-w-5xl">
          <h1 className="font-display text-5xl leading-[1.05] font-black italic text-white sm:text-6xl lg:text-7xl lg:whitespace-nowrap xl:text-[4.75rem]">
            <span className="block animate-slide-left">Powering</span>
            <span className="block animate-slide-left [animation-delay:200ms]">
              <span className="relative inline-block bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text pr-2 text-transparent">
                A Brighter
                <span className="absolute -bottom-2 left-0 h-1 w-24 origin-left animate-underline rounded-full bg-brand-500" />
              </span>{" "}
              Tomorrow
            </span>
          </h1>
          <p className="mt-8 max-w-md animate-fade-up text-lg text-blue-50/90 [animation-delay:500ms] md:text-xl">
            Innovative Energy &amp; Industrial Solutions for a Sustainable Future.
          </p>
          {/* <div className="mt-10 flex animate-fade-up flex-wrap gap-4 [animation-delay:700ms]">
            <a href="#contact" className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-8 py-4 font-bold text-white shadow-xl shadow-brand-600/40 transition-transform hover:-translate-y-1">
              <span className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-white/30" />
              Get a Quote <Icon name="arrow" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 font-bold text-white backdrop-blur-sm transition hover:border-brand-500 hover:text-brand-400">
              Our Projects
            </a>
          </div> */}
        </div>
      </div>

    </section>
  );
}
