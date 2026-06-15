"use client";

import { useEffect, useRef, useState } from "react";

const MARQUEE_WORDS = [
  "BRANDING",
  "LOGOS",
  "POSTERS",
  "IDENTITY",
  "SOCIAL",
  "VISUALS",
  "TYPOGRAPHY",
  "CAMPAIGNS",
];

// Animated counter — counts up when scrolled into view
function CountUp({ value, suffix = "", duration = 1800 }) {
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, value, duration]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden px-6 pt-8 pb-0 md:px-10 lg:px-16">
      {/* PROMINENT NAVBAR */}
      <nav className="flex items-center justify-between py-4">
        <a href="#" className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 ring-1 ring-emerald-400/40 backdrop-blur">
            <span className="font-mono text-sm font-bold text-emerald-300">
              H
            </span>
          </span>
          <span className="font-mono text-base font-bold tracking-wider text-neutral-100">
            HAMZA<span className="text-emerald-400">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#experience"
            className="rounded-full px-5 py-2.5 text-sm font-medium tracking-wide text-neutral-200 transition hover:bg-white/5 hover:text-emerald-400"
          >
            Experience
          </a>
          <a
            href="#portfolio"
            className="rounded-full px-5 py-2.5 text-sm font-medium tracking-wide text-neutral-200 transition hover:bg-white/5 hover:text-emerald-400"
          >
            Work
          </a>
          <a
            href="/projects"
            className="rounded-full px-5 py-2.5 text-sm font-medium tracking-wide text-neutral-200 transition hover:bg-white/5 hover:text-emerald-400"
          >
            Archive
          </a>
          <a
            href="#contact"
            className="rounded-full px-5 py-2.5 text-sm font-medium tracking-wide text-neutral-200 transition hover:bg-white/5 hover:text-emerald-400"
          >
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-neutral-950 transition hover:bg-emerald-400 md:inline-flex"
        >
          Hire me →
        </a>
      </nav>

      {/* MAIN HERO — two-column on lg, stacked on mobile */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center gap-8 py-8 lg:flex-row lg:gap-12 lg:py-16">
        {/* LEFT — text */}
        <div className="flex-1 text-center lg:text-left">
          <div
            className="mb-4 inline-flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-emerald-400 opacity-0 animate-slide-up"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="h-px w-10 bg-emerald-400" />
            GRAPHIC DESIGNER @ CAIPSD
          </div>

          {/* Smaller, more controlled headline */}
          <h1
            className="text-[clamp(2.5rem,7vw,5.5rem)] font-black uppercase leading-[0.95] tracking-tighter opacity-0 animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="block text-neutral-100">Muhammad</span>
            <span className="block bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 bg-clip-text text-transparent">
              Hamza
            </span>
            <span className="block text-neutral-100">Awais.</span>
          </h1>

          {/* PROMINENT bio + location */}
          <div
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:max-w-2xl opacity-0 animate-slide-up"
            style={{ animationDelay: "0.4s" }}
          >
            <div>
              <div className="font-mono text-[11px] tracking-[0.25em] text-emerald-400">
                /// BIO
              </div>
              <p className="mt-3 text-base leading-relaxed text-neutral-200 md:text-lg">
                Two years turning simple ideas into visual statements. Logos,
                posters, branding, social — built around originality and
                obsessive attention to detail.
              </p>
            </div>
            <div>
              <div className="font-mono text-[11px] tracking-[0.25em] text-emerald-400">
                /// BASED IN
              </div>
              <p className="mt-3 text-base leading-relaxed text-neutral-200 md:text-lg">
                Kot Mithan, Rajanpur
                <br />
                Pakistan
              </p>
            </div>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start opacity-0 animate-slide-up"
            style={{ animationDelay: "0.55s" }}
          >
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-3 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-neutral-950 transition hover:bg-emerald-400"
            >
              View the work
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full border border-neutral-700 bg-neutral-900/50 px-7 py-3.5 text-sm font-medium text-neutral-100 backdrop-blur transition hover:border-emerald-400/40 hover:text-emerald-300"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* RIGHT — Portrait */}
        <div
          className="relative w-full max-w-sm flex-shrink-0 opacity-0 animate-slide-up lg:max-w-md"
          style={{ animationDelay: "0.3s" }}
        >
          {/* Decorative blob behind portrait */}
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-emerald-500/30 via-teal-500/20 to-violet-500/30 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-900/50 backdrop-blur">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hamza-portrait.jpg"
              alt="Muhammad Hamza Awais — Graphic Designer"
              className="aspect-[4/5] w-full object-cover"
              loading="eager"
            />
            {/* Subtle overlay for cohesion with dark theme */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent" />

            {/* Floating badge */}
            <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-neutral-950/80 px-3 py-1.5 backdrop-blur">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] tracking-widest text-emerald-300">
                AVAILABLE
              </span>
            </div>
          </div>

          {/* Stat callout overlapping the portrait */}
          <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-emerald-400/30 bg-neutral-950/90 px-5 py-3 backdrop-blur sm:block">
            <div className="text-3xl font-black text-emerald-400">
              <CountUp value={2} suffix="+" />
            </div>
            <div className="font-mono text-[10px] tracking-widest text-neutral-400">
              YEARS DESIGNING
            </div>
          </div>
        </div>
      </div>

      {/* HERO STATS STRIP */}
      <div className="relative z-10 mx-auto w-full max-w-7xl border-t border-neutral-800/70 py-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          <StatItem value={78} suffix="+" label="Designs Delivered" />
          <StatItem value={20} suffix="+" label="Students Trained" />
          <StatItem value={2} suffix=" Yrs" label="Experience" />
          <StatItem value={4} suffix="+" label="Organizations Served" />
        </div>
      </div>

      {/* Kinetic marquee */}
      <div className="relative z-10 border-y border-neutral-800/80 bg-neutral-950/40 py-5 backdrop-blur">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS].map(
            (word, i) => (
              <span
                key={i}
                className="mx-6 text-4xl font-black uppercase tracking-tight text-neutral-100 md:text-6xl"
              >
                {word}
                <span className="ml-6 text-emerald-400">✦</span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}

function StatItem({ value, suffix, label }) {
  return (
    <div className="text-center md:text-left">
      <div className="text-4xl font-black tracking-tight text-neutral-100 md:text-5xl">
        <CountUp value={value} suffix={suffix} />
      </div>
      <div className="mt-1 font-mono text-[11px] tracking-[0.2em] text-neutral-400 md:text-xs">
        {label.toUpperCase()}
      </div>
    </div>
  );
}
