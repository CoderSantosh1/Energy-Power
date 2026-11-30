"use client";

import { useState, type FormEvent } from "react";

/** Footer newsletter input with the round orange send button. Front-end only: connect onSubmit to your email service. */
export default function NewsletterForm() {
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(true);
    e.currentTarget.reset();
  };

  return (
    <form onSubmit={onSubmit} className="mt-5">
      <div className="flex items-center rounded-full border border-white/25 bg-white/5 py-1 pl-6 pr-1 transition focus-within:border-brand-500 focus-within:bg-white/10">
        <input
          required
          type="email"
          name="email"
          placeholder="Your Email Address"
          aria-label="Your email address"
          className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] text-white outline-none placeholder:text-blue-100/60"
        />
        <button
          aria-label="Subscribe"
          className="group grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-lg shadow-brand-600/40 transition hover:scale-110"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="currentColor" aria-hidden="true">
            <path d="M21.4 2.6a1 1 0 0 0-1.1-.2L2.9 9.6a1 1 0 0 0 .1 1.9l7 2.4 2.4 7a1 1 0 0 0 1.9.1l7.2-17.4a1 1 0 0 0-.1-1Zm-8 14.6-1.6-4.6 4.4-4.4-5.7 3.6-4.6-1.6 12.4-5.2Z" />
          </svg>
        </button>
      </div>
      {done && <p className="mt-3 animate-fade-up text-sm font-semibold text-emerald-400">Subscribed! Thanks for joining.</p>}
    </form>
  );
}
