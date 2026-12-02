import Image from "next/image";
import { site, type IndustrixProjectsData } from "@/data/index";
import Icon from "./Icon";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  const data: IndustrixProjectsData = site.projects;
  return (
    <section id="projects" className="relative overflow-hidden bg-navy-900 py-16 md:py-20">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-brand-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-blue-500/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading light eyebrow={data.badge} title={data.titlePrefix} highlight={data.titleHighlight} text={data.description} />
        <div className="grid gap-8 md:grid-cols-2">
          {data.projects.map((p, i) => (
            <Reveal key={p.id} from={i % 2 ? "right" : "left"} delay={i * 100}>
              <article className="group overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:ring-brand-500/60">
                <div className="img-reveal relative h-64 overflow-hidden">
                  <Image src={p.image} alt={p.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span className={`absolute left-5 top-5 rounded-full px-4 py-1.5 text-xs font-bold ${p.progress === 100 ? "bg-emerald-500 text-white" : "bg-brand-500 text-white"}`}>
                    {p.status}
                  </span>
                  <span className="absolute right-5 top-5 rounded-full bg-navy-950/70 px-4 py-1.5 text-xs font-bold text-white backdrop-blur">{p.capacity}</span>
                </div>
                <div className="p-7">
                  <p className="flex items-center gap-1.5 text-sm text-blue-200/80">
                    <Icon name="pin" className="h-4 w-4 text-brand-400" /> {p.location}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">{p.title}</h3>
                  <div className="mt-6">
                    <div className="flex justify-between text-sm font-semibold text-blue-100">
                      <span>{data.progressLabel}</span>
                      <span>{p.progress}%</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full origin-left animate-underline rounded-full bg-gradient-to-r from-brand-400 to-brand-600" style={{ width: `${p.progress}%` }} />
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
