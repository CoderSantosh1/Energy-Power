"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  from?: "up" | "left" | "right" | "zoom";
  delay?: number; // ms
  className?: string;
};

/** Scroll-reveal animation: fades/slides children in when they enter the viewport. */
export default function Reveal({ children, from = "up", delay = 0, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  // kept in React state (not added to the DOM by hand) so a re-render can never remove it
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  return (
    <div ref={ref} data-from={from} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${visible ? "is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}
