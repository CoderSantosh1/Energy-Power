import Image from "next/image";
import { site, type IndustrixAboutData, type IndustrixServicesData } from "@/data/index";
import Icon from "./Icon";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  const data: IndustrixAboutData = site.about;
  const svc: IndustrixServicesData = site.services;
  return (
    <>
    <section id="about" className="relative overflow-hidden pt-16 pb-12 md:pt-20 md:pb-16">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal from="left" className="relative">
          <div className="absolute -left-6 -top-6 h-40 w-40 rounded-3xl bg-brand-500/15" />
          <div className="absolute -bottom-6 -right-6 h-40 w-40 rounded-full border-[14px] border-navy-900/10" />
          <div className="img-reveal img-zoom relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-navy-900/25">
            <Image src={data.image.src} alt={data.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-8 left-8 flex animate-float items-center gap-4 rounded-2xl bg-white p-5 shadow-xl">
            <span className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 text-white">
              <Icon name={data.experience.icon} className="h-7 w-7" />
            </span>
            <div>
              <div className="font-display text-2xl font-extrabold text-navy-900">{data.experience.number}</div>
              <div className="text-sm text-slate-500">{data.experience.label}</div>
            </div>
          </div>
        </Reveal>

        <Reveal from="right">
          <span className="text-xs font-bold tracking-[0.2em] text-brand-600 uppercase">{data.badge}</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 italic md:text-5xl">
            {data.titlePrefix} <span className="text-brand-500">{data.titleHighlight}</span>{data.titleSuffix}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-500">
            {data.description}
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {data.points.map((p) => (
              <li key={p.id} className="flex items-center gap-3 font-semibold text-navy-900">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-500 text-white">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                {p.label}
              </li>
            ))}
          </ul>
          <a href={data.button.href} className="mt-10 inline-flex items-center gap-2 rounded-full bg-navy-900 px-8 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-brand-600">
            {data.button.label} <Icon name="arrow" className="h-5 w-5" />
          </a>
        </Reveal>
      </div>
    </section>

    {/* services */}
    <section id="services" className="relative overflow-hidden pt-8 pb-16 md:pb-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow={svc.badge} title={svc.titlePrefix} highlight={svc.titleHighlight} text={svc.description} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {svc.services.map((s, i) => (
            <Reveal key={s.id} delay={i * 100} className="h-full">
              <a href={svc.readMoreHref} className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-navy-900/15">
                <div className="absolute inset-0 -z-0 origin-bottom scale-y-0 bg-gradient-to-br from-navy-900 to-navy-700 transition-transform duration-500 group-hover:scale-y-100" />
                <div className="relative flex flex-1 flex-col">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-500/10 text-brand-600 transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-brand-500 group-hover:text-white">
                    <Icon name={s.icon} className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold text-navy-900 transition-colors group-hover:text-white">{s.title}</h3>
                  <p className="mt-3 text-slate-500 transition-colors group-hover:text-blue-100/80">{s.text}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-brand-600 group-hover:text-brand-400">
                    {svc.readMoreLabel} <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
