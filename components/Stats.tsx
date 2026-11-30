import { site, type IndustrixStatsData } from "@/data/index";
import Counter from "./Counter";
import Reveal from "./Reveal";

export default function Stats() {
  const { stats, marqueeItems }: IndustrixStatsData = site.stats;
  return (
    <section className="relative z-10 -mt-20 px-5">
      <Reveal from="zoom" className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-slate-200 shadow-2xl shadow-navy-900/20 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.id} className="group bg-white p-6 text-center transition-colors hover:bg-navy-900 md:p-8">
              <div className="font-display text-3xl font-extrabold text-navy-900 transition-colors group-hover:text-brand-400 md:text-4xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-sm font-medium text-slate-500 transition-colors group-hover:text-blue-100">{s.label}</div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* infinite marquee of capabilities */}
      <div className="mt-16 overflow-hidden border-y border-slate-100 py-6">
        <div className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
          {[...marqueeItems, ...marqueeItems].map((m, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-2xl font-extrabold whitespace-nowrap text-navy-900/15 italic md:text-4xl">
              {m}
              <span className="h-3 w-3 rotate-45 bg-brand-500" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
