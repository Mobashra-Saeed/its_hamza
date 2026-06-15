"use client";

const FEATURED = [
  {
    slug: "echelon",
    title: "Echelon Massage",
    subtitle: "International Client · Fiverr",
    description:
      "Full visual identity and promotional asset suite for a premium massage spa brand — hero compositions, service cards, editorial layouts, and final spreads.",
    year: "2026",
    tag: "BRAND IDENTITY",
    accent: "emerald",
    images: [
      "/images/echelon-1.jpg",
      "/images/echelon-2.jpg",
      "/images/echelon-3.jpg",
    ],
    isHero: true,
  },
  {
    slug: "rri",
    title: "Rise & Rights — Cabinet Series",
    subtitle: "Director, Media Team",
    description:
      "Cabinet reveal campaign for the 2026-27 leadership term. Designed a reusable brand template and rolled it out across the full leadership lineup.",
    year: "2026",
    tag: "CAMPAIGN",
    accent: "teal",
    images: ["/images/rri-1.jpg", "/images/rri-2.jpg"],
  },
  {
    slug: "menu",
    title: "Restaurant Menu Design",
    subtitle: "Melado & Café Forest Nook, Bahawalpur",
    description:
      "Complete menu card design systems for two restaurants — typography hierarchy, food layout composition, and brand-consistent print delivery.",
    year: "2025",
    tag: "PRINT · MENU DESIGN",
    accent: "violet",
    images: ["/images/menu-melado-1.jpg", "/images/menu-forest-1.jpg"],
  },
];

const accentMap = {
  emerald: { text: "text-emerald-400", line: "bg-emerald-400", border: "hover:border-emerald-400/60" },
  teal: { text: "text-teal-400", line: "bg-teal-400", border: "hover:border-teal-400/60" },
  violet: { text: "text-violet-400", line: "bg-violet-400", border: "hover:border-violet-400/60" },
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative px-6 py-28 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-teal-400">
              <span className="h-px w-12 bg-teal-400" />
              /// 03 — FEATURED WORK
            </div>
            <h2 className="text-4xl font-black uppercase leading-none tracking-tighter md:text-6xl">
              Selected
              <br />
              <span className="bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-500 bg-clip-text text-transparent">
                projects.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-neutral-400">
            Three featured projects from the archive — branding, campaigns,
            and print design. For the full archive, see all work below.
          </p>
        </div>

        {/* Featured projects */}
        <div className="space-y-20">
          {FEATURED.map((project, idx) => (
            <FeaturedCard key={project.slug} project={project} index={idx} />
          ))}
        </div>

        {/* CTA — View all work */}
        <div className="mt-20 flex flex-col items-center justify-center gap-6 border-t border-neutral-800 pt-16 text-center">
          <p className="max-w-md text-sm text-neutral-400">
            See the full archive — RRI Cabinet, CPS Cabinet, DOIT Internship, IT
            Club, social media posts, restaurant menus, and more.
          </p>
          <a
            href="/projects"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-emerald-500 px-10 py-5 text-base font-bold text-neutral-950 transition-all duration-300 hover:bg-emerald-400 hover:shadow-[0_0_40px_rgba(16,185,129,0.4)]"
          >
            <span className="relative z-10">View all work</span>
            <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
            {/* Shimmer effect on hover */}
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>
          <div className="font-mono text-[10px] tracking-widest text-neutral-500">
            78+ DESIGNS · 9 CATEGORIES
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ project, index }) {
  const a = accentMap[project.accent];
  const isReversed = index % 2 === 1;

  return (
    <div
      className={`grid gap-8 md:gap-12 lg:grid-cols-2 lg:items-center ${
        isReversed ? "lg:[direction:rtl]" : ""
      }`}
    >
      {/* Images side */}
      <div className="space-y-4 lg:[direction:ltr]">
        {project.isHero ? (
          // Hero treatment: large primary image + thumbnail row
          <>
            <div className={`group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 transition-all duration-500 ${a.border}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.images[0]}
                alt={project.title}
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/40 to-transparent" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {project.images.slice(1).map((src) => (
                <div
                  key={src}
                  className={`group relative overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 transition-all duration-500 ${a.border}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt=""
                    className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </>
        ) : (
          // Standard: 2-image collage
          <div className="grid grid-cols-2 gap-4">
            {project.images.map((src) => (
              <div
                key={src}
                className={`group relative overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 transition-all duration-500 ${a.border}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Text side */}
      <div className="space-y-5 lg:[direction:ltr] lg:px-4">
        <div className="flex items-center gap-3">
          <span className={`font-mono text-xs tracking-[0.3em] ${a.text}`}>
            /// {String(index + 1).padStart(2, "0")}
          </span>
          <span className={`h-px w-10 ${a.line}`} />
          <span className="font-mono text-xs text-neutral-500">
            {project.year}
          </span>
        </div>

        <div className={`font-mono text-[11px] tracking-[0.3em] ${a.text}`}>
          {project.tag}
        </div>

        <h3 className="text-3xl font-black uppercase leading-tight tracking-tight md:text-5xl">
          {project.title}
        </h3>

        <div className="text-sm text-neutral-300">{project.subtitle}</div>

        <p className="max-w-md text-base leading-relaxed text-neutral-400">
          {project.description}
        </p>

        <div className={`pt-2`}>
          <span className={`inline-flex items-center gap-2 font-mono text-xs tracking-widest ${a.text}`}>
            DELIVERED · CLIENT APPROVED ✦
          </span>
        </div>
      </div>
    </div>
  );
}
