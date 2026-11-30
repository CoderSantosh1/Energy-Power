import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  text,
  light = false,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-brand-600 uppercase">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-500" />
        {eyebrow}
      </span>
      <h2 className={`mt-4 font-display text-3xl font-extrabold italic md:text-5xl ${light ? "text-white" : "text-navy-900"}`}>
        {title} {highlight && <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">{highlight}</span>}
      </h2>
      {text && <p className={`mt-4 text-base md:text-lg ${light ? "text-blue-100/80" : "text-slate-500"}`}>{text}</p>}
    </Reveal>
  );
}
