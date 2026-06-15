"use client";

import { useEffect, useRef, useState } from "react";

const EXPERIENCES = [
  {
    tag: "01",
    title: "IUB Societies Collective",
    role: "Lead Graphic Designer",
    period: "2024 — Present",
    description:
      "Designed posters, banners, and event graphics for IUB Culture Promotion Society, IUB Debating Society, Literary Society IUB, and the IT Club IUB. Maintained brand consistency across competitions and campus campaigns.",
    accent: "emerald",
  },
  {
    tag: "02",
    title: "Rise and Rights Initiatives",
    role: "Director — Media Team",
    period: "2024 — Present",
    description:
      "Leading the creative direction of social impact campaigns. Built a visual language for advocacy work that travels across feeds, print, and on-ground activations.",
    accent: "teal",
  },
  {
    tag: "03",
    title: "PM Youth Development Center",
    role: "Active Member",
    period: "2024 — Present",
    description:
      "Contributing design and creative direction to regional youth development initiatives — translating policy and programs into visuals that actually resonate.",
    accent: "violet",
  },
  {
    tag: "04",
    title: "Canva Design Workshop",
    role: "Lead Trainer",
    period: "On-Campus",
    description:
      "Ran a hands-on physical workshop teaching practical design — from layout fundamentals to brand-ready social graphics.",
    accent: "emerald",
  },
];

const accentMap = {
  emerald: {
    border: "hover:border-emerald-400/60",
    glow: "group-hover:bg-emerald-500/10",
    text: "text-emerald-400",
    line: "bg-emerald-400",
  },
  teal: {
    border: "hover:border-teal-400/60",
    glow: "group-hover:bg-teal-500/10",
    text: "text-teal-400",
    line: "bg-teal-400",
  },
  violet: {
    border: "hover:border-violet-400/60",
    glow: "group-hover:bg-violet-500/10",
    text: "text-violet-400",
    line: "bg-violet-400",
  },
};

function CountUp({ value, suffix = "", duration = 2000 }) {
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

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-28 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-emerald-400">
              <span className="h-px w-12 bg-emerald-400" />
              /// 02 — EXPERIENCE
            </div>
            <h2 className="text-4xl font-black uppercase leading-none tracking-tighter md:text-6xl">
              Where I&apos;ve
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                made noise.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-neutral-400">
            Two years across student societies, advocacy media teams, and youth
            development — design that gets shipped, printed, and posted.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {EXPERIENCES.map((exp) => {
            const a = accentMap[exp.accent];
            return (
              <div
                key={exp.tag}
                className={`group relative overflow-hidden border border-neutral-800 bg-neutral-900/40 p-7 backdrop-blur transition-all duration-500 ${a.border} hover:bg-neutral-900/70`}
              >
                <div
                  className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${a.glow}`}
                />
                <div className="relative z-10 mb-5 flex items-center justify-between">
                  <span
                    className={`font-mono text-xs tracking-[0.3em] ${a.text}`}
                  >
                    /// {exp.tag}
                  </span>
                  <span className="font-mono text-xs text-neutral-500">
                    {exp.period}
                  </span>
                </div>
                <h3 className="relative z-10 mb-2 text-xl font-black uppercase tracking-tight md:text-2xl">
                  {exp.title}
                </h3>
                <div
                  className={`relative z-10 mb-4 font-mono text-xs tracking-widest ${a.text}`}
                >
                  {exp.role.toUpperCase()}
                </div>
                <p className="relative z-10 text-sm leading-relaxed text-neutral-400">
                  {exp.description}
                </p>
                <div
                  className={`absolute bottom-0 left-0 h-px w-0 transition-all duration-700 group-hover:w-full ${a.line}`}
                />
              </div>
            );
          })}
        </div>

        {/* Animated impact stats */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-neutral-800 pt-10 md:grid-cols-3">
          <StatBlock
            value={20}
            suffix="+"
            label="Students Trained"
            sub="Through the online academy — branding, poster design, social graphics."
          />
          <StatBlock
            value={2}
            suffix=" Yrs"
            label="Years In"
            sub="Designing across student, advocacy, and youth-dev verticals."
          />
          <StatBlock
            value={4}
            suffix="+"
            label="Orgs Served"
            sub="IUB Societies, IT Club, Rise & Rights, PM Youth Development."
          />
        </div>
      </div>
    </section>
  );
}

function StatBlock({ value, suffix, label, sub }) {
  return (
    <div className="group relative border border-neutral-800 bg-neutral-900/30 p-8 transition-all duration-500 hover:border-emerald-400/40 hover:bg-neutral-900/60">
      <div className="text-5xl font-black tracking-tighter text-neutral-100 md:text-6xl">
        <CountUp value={value} suffix={suffix} />
      </div>
      <div className="mt-2 font-mono text-xs tracking-widest text-emerald-400">
        {label.toUpperCase()}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-neutral-400">{sub}</p>
    </div>
  );
}
