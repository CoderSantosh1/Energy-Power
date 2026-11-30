
import Image from "next/image";
import {
  footerImages,
  footerLinks,
  footerServices,
  images,
  socialLinks,
} from "@/data/site";
import Reveal from "./Reveal";

const glyph: Record<string, string> = {
  linkedin: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4V9.5Z",
  youtube: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15V9l5.8 3-5.8 3Z",
  x: "M17.8 2.5h3.3l-7.2 8.2 8.5 10.8h-6.6l-5.2-6.6-5.9 6.6H1.4l7.7-8.8L1 2.5h6.8l4.7 6.1 5.3-6.1Zm-1.2 17.1h1.8L7.5 4.3H5.6l11 15.3Z",
  facebook: "M14 8.5V6.6c0-.9.6-1.1 1-1.1h2.6V1.6L14 1.5c-4 0-4.9 3-4.9 4.9v2.1H6.8v4h2.3V22.5h4.9v-10h3.3l.4-4H14Z",
  instagram: "M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3c1.2-.1 1.6-.1 4.8-.1Zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4Zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.9a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9Z",
  bolt: "M14 1 4 14h7l-2 9 11-14h-7l1-8Z",
  drop: "M12 2s-7 7.6-7 12.5A7 7 0 0 0 12 22a7 7 0 0 0 7-7.5C19 9.6 12 2 12 2Zm-3 13a1 1 0 0 1 2 0 2 2 0 0 0 2 2 1 1 0 0 1 0 2 4 4 0 0 1-4-4Z",
  flask: "M8 2h8v2h-1v5.3l5.6 9.4A2.2 2.2 0 0 1 18.7 22H5.3a2.2 2.2 0 0 1-1.9-3.3L9 9.3V4H8V2Zm3 2v5.9L8.3 14.5h7.4L13 9.9V4h-2Z",
  industry: "M2 21V11l5-3v3l5-3v3l5-3V3h4v18H2Zm4-5v2h2v-2H6Zm5 0v2h2v-2h-2Zm5 0v2h2v-2h-2Z",
  car: "M5.4 5.6A2 2 0 0 1 7.3 4h9.4a2 2 0 0 1 1.9 1.6L20 10h1a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-1v1.5a1.5 1.5 0 0 1-3 0V18H7v1.5a1.5 1.5 0 0 1-3 0V18H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h1l1.4-4.4ZM7.2 6l-1 4h11.6l-1-4H7.2ZM6.5 12.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm11 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z",
  wrench: "M21.7 6.3a6 6 0 0 1-7.9 7.4l-7.6 7.6a2.4 2.4 0 0 1-3.5-3.5l7.6-7.6a6 6 0 0 1 7.4-7.9l-3.9 3.9.6 2.9 2.9.6 4.4-3.4Z",
  phone: "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z",
  mail: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.6 2L12 12.4 19.4 7H4.6ZM20 8.6l-8 5.9-8-5.9V17h16V8.6Z",
  pin: "M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z",
};

const G = ({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d={glyph[name]} fillRule="evenodd" />
  </svg>
);

const Heading = ({ children }: { children: string }) => (
  <h4 className="font-display text-lg font-bold text-white sm:text-xl xl:text-2xl">
    {children}
    <span className="mt-3 block h-[3px] w-16 origin-left rounded-full bg-brand-500 transition-transform duration-500 group-hover/col:scale-x-125 sm:w-20" />
  </h4>
);

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#071533] text-blue-50/90">

      {/* Background */}
      <div
        className="absolute right-0 top-0 -z-20 h-[62%] w-full lg:w-[72%]"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 30%), linear-gradient(to bottom, #000 55%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 30%), linear-gradient(to bottom, #000 55%, transparent 100%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      >
        <Image
          src={footerImages.refinery}
          alt=""
          fill
          className="animate-ken-burns object-cover object-bottom"
        />
      </div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-[#071533]/40 to-[#071533]" />

      <Image
        src={footerImages.waves}
        alt=""
        fill
        className="pointer-events-none -z-10 object-fill"
      />

      {/* Dotted patterns */}
      <div className="pointer-events-none absolute left-2 top-[48%] -z-10 h-28 w-16 bg-[radial-gradient(#ffffff40_1.5px,transparent_1.5px)] [background-size:14px_14px]" />

      <div className="pointer-events-none absolute bottom-28 right-6 -z-10 h-24 w-28 bg-[radial-gradient(#ffffff40_1.5px,transparent_1.5px)] [background-size:14px_14px]" />

      {/* Main footer columns */}
      <div className="mx-auto grid max-w-[88rem] grid-cols-2 gap-x-5 gap-y-12 px-4 pb-12 pt-32 sm:gap-x-8 sm:px-6 sm:pt-40 lg:grid-cols-[1.3fr_0.75fr_1.1fr_1.3fr] lg:gap-0 lg:px-8 lg:pb-16 lg:pt-56">

        {/* Brand */}
        <Reveal from="left" className="col-span-2 min-w-0 lg:col-span-1 lg:pr-8">
          <a href="#home" className="group flex items-center gap-3 sm:gap-4">
            <Image
              src={images.logo}
              alt="Industrix logo"
              width={96}
              height={96}
              className="h-14 w-14 shrink-0 transition-transform duration-500 group-hover:rotate-12 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
            />
            <span className="min-w-0 leading-tight">
              <span className="block font-display text-3xl font-extrabold italic text-white sm:text-4xl xl:text-5xl">
                Industrix
              </span>
              <span className="block text-sm text-blue-50 sm:text-lg lg:text-xl">
                Industrial Solutions
              </span>
            </span>
          </a>

          <p className="mt-5 max-w-md text-sm leading-relaxed sm:mt-7 sm:text-lg">
            Innovative Energy &amp; Industrial Solutions for a Sustainable Future.
          </p>

          <span className="mt-5 block h-[3px] w-20 rounded-full bg-brand-500 sm:mt-6 sm:w-24" />

          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            {socialLinks.map((s) => (
              <a
                key={s.name}
                href={s.href}
                aria-label={s.name}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/40 text-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-500 hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/40 sm:h-12 sm:w-12"
              >
                <G name={s.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            ))}
          </div>
        </Reveal>

        {/* Quick Links */}
        <Reveal
          delay={100}
          className="group/col min-w-0 lg:border-l lg:border-white/10 lg:px-7 xl:px-10"
        >
          <Heading>Quick Links</Heading>

          <ul className="mt-6 space-y-3 text-sm sm:mt-8 sm:space-y-3.5 sm:text-base xl:text-lg">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group flex items-center gap-2 transition-colors hover:text-brand-400 sm:gap-4"
                >
                  <span className="font-bold text-brand-500 transition-transform group-hover:translate-x-1">
                    &gt;
                  </span>
                  <span>{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Services */}
        <Reveal
          delay={200}
          className="group/col min-w-0 lg:border-l lg:border-white/10 lg:px-7 xl:px-10"
        >
          <Heading>Our Services</Heading>

          <ul className="mt-6 space-y-3 text-sm sm:mt-8 sm:space-y-4 sm:text-base xl:text-lg">
            {footerServices.map((s) => (
              <li key={s.label}>
                <a
                  href="#about"
                  className="group flex items-center gap-2 transition-colors hover:text-brand-400 sm:gap-4"
                >
                  <span className="shrink-0 text-brand-500 transition-transform duration-300 group-hover:scale-125">
                    <G name={s.icon} className="h-5 w-5 sm:h-7 sm:w-7" />
                  </span>
                  <span>{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Contact */}
        <Reveal
          from="right"
          delay={300}
          className="group/col min-w-0 lg:border-l lg:border-white/10 lg:pl-7 xl:pl-10"
        >
          <Heading>Contact Us</Heading>

          <ul className="mt-6 space-y-4 text-sm sm:mt-8 sm:text-base xl:text-lg">
            <li>
              <a
                href="tel:+1000000"
                className="flex items-start gap-2 break-words hover:text-brand-400 sm:gap-4"
              >
                <G name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-brand-500 sm:h-7 sm:w-7" />
                <span>+1 000000</span>
              </a>
            </li>

            <li>
              <a
                href="mailto:info@xyz.com"
                className="flex items-start gap-2 break-all hover:text-brand-400 sm:gap-4"
              >
                <G name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-brand-500 sm:h-7 sm:w-7" />
                <span>info@xyz.com</span>
              </a>
            </li>

            <li className="flex items-start gap-2 sm:gap-4">
              <G name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-brand-500 sm:h-7 sm:w-7" />
              <span>Main Street, USA</span>
            </li>
          </ul>
        </Reveal>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/15 bg-[#06122b]/80">
        <div className="mx-auto flex max-w-[88rem] flex-col items-center gap-4 px-4 py-5 text-center text-xs sm:px-6 sm:text-sm lg:flex-row lg:justify-between lg:px-8 lg:py-6 lg:text-left lg:text-[15px]">

          <p>© 2026 Industrix. All rights reserved. Powered by Lestow.</p>

          <nav className="hidden md:flex flex-wrap items-center justify-center gap-2 sm:gap-4 lg:gap-7">
            <a href="#" className="hover:text-brand-400">Privacy Policy</a>
            <span className="text-white/40">|</span>
            <a href="#" className="hover:text-brand-400">Terms &amp; Conditions</a>
            <span className="text-white/40">|</span>
            <a href="#" className="hover:text-brand-400">Sitemap</a>
          </nav>

          {/* <p className="flex items-center gap-3 italic sm:gap-6">
            <span className="hidden h-px w-16 bg-brand-500 sm:block lg:w-28" />
            Engineering a Sustainable Tomorrow
          </p> */}

        </div>
      </div>
    </footer>
  );
}
