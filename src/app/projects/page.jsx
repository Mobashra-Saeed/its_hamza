"use client";

import { useState, useMemo } from "react";

// =============================================================
// All projects in the archive. Each item has a `category` used by
// the filter pills. New images: new-1..5 (design pieces) and pubg-1.
// =============================================================
const ALL_PROJECTS = [
  // ---------- BRANDING ----------
  ...Array.from({ length: 6 }, (_, i) => ({
    src: `/images/echelon-${i + 1}.jpg`,
    title: "Echelon Massage",
    category: "Branding",
    project: "Echelon Massage Spa",
  })),
  {
    src: "/images/logo-menu.png",
    title: "Custom Logo Mark",
    category: "Branding",
    project: "Logo Design",
  },
  ...Array.from({ length: 6 }, (_, i) => ({
    src: `/images/fiverr-${i + 1}.jpg`,
    title: "Fiverr Gig Identity",
    category: "Branding",
    project: "Self-Promotion",
  })),

  // ---------- CABINET SERIES ----------
  ...Array.from({ length: 10 }, (_, i) => ({
    src: `/images/rri-${i + 1}.jpg`,
    title: "RRI Cabinet 2026-27",
    category: "Cabinet Series",
    project: "Rise & Rights Initiatives",
  })),
  ...Array.from({ length: 10 }, (_, i) => ({
    src: `/images/cps-${i + 1}.jpg`,
    title: "CPS Cabinet 2026-27",
    category: "Cabinet Series",
    project: "IUB Culture Promotion Society",
  })),

  // ---------- MENUS ----------
  ...Array.from({ length: 10 }, (_, i) => ({
    src: `/images/menu-melado-${i + 1}.jpg`,
    title: "Melado Menu",
    category: "Menus",
    project: "Melado Restaurant, Bahawalpur",
  })),
  ...Array.from({ length: 2 }, (_, i) => ({
    src: `/images/menu-forest-${i + 1}.jpg`,
    title: "Café Forest Nook Menu",
    category: "Menus",
    project: "Café Forest Nook, Bahawalpur",
  })),

  // ---------- EVENTS ----------
  ...Array.from({ length: 10 }, (_, i) => ({
    src: `/images/doit-${i + 1}.jpg`,
    title: "DOIT Internship",
    category: "Events",
    project: "IUB Directorate of IT",
  })),
  ...Array.from({ length: 7 }, (_, i) => ({
    src: `/images/itclub-${i + 1}.jpg`,
    title: "IT Club Graphics",
    category: "Events",
    project: "IUB IT Club",
  })),
  ...Array.from({ length: 10 }, (_, i) => ({
    src: `/images/social-${i + 1}.jpg`,
    title: "Social Media Post",
    category: "Events",
    project: "Various Brands",
  })),
  // New event posters
  {
    src: "/images/pubg-1.jpg",
    title: "PUBG Mobile Tournament",
    category: "Events",
    project: "IUB IT Sports Club — Sports Gala",
  },
  // New social/campaign designs
  {
    src: "/images/new-1.jpg",
    title: "Blood Donation Day",
    category: "Events",
    project: "CAIPSD Campaign",
  },
  {
    src: "/images/new-2.jpg",
    title: "MOVE Anonymous",
    category: "Branding",
    project: "Typography Study",
  },
  {
    src: "/images/new-3.jpg",
    title: "World Blood Donor Day",
    category: "Events",
    project: "CAIPSD Campaign",
  },
  {
    src: "/images/new-4.jpg",
    title: "Opening New Doors",
    category: "Branding",
    project: "Education Campaign",
  },
  {
    src: "/images/new-5.jpg",
    title: "Shaping Futures",
    category: "Branding",
    project: "CAIPSD",
  },

  // ---------- CERTIFICATES (we still list them but filter separately) ----------
  ...Array.from({ length: 6 }, (_, i) => ({
    src: `/images/cert-${i + 1}.jpg`,
    title: `Certificate ${String(i + 1).padStart(2, "0")}`,
    category: "Certificates",
    project: "Credentials",
  })),
];

const CATEGORIES = ["All", "Branding", "Cabinet Series", "Menus", "Events", "Certificates"];

export default function ProjectsPage() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    if (active === "All") return ALL_PROJECTS;
    return ALL_PROJECTS.filter((p) => p.category === active);
  }, [active]);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-neutral-950 text-neutral-100">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-emerald-500/15 blur-[150px] animate-pulse-glow" />
        <div className="absolute top-1/2 -right-40 h-[600px] w-[600px] rounded-full bg-teal-500/10 blur-[150px] animate-pulse-glow" />
      </div>

      <div className="relative z-10">
        {/* ============ HEADER / NAV BACK ============ */}
        <header className="border-b border-neutral-800/70 px-6 py-5 md:px-10 lg:px-16">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <a
              href="/"
              className="group inline-flex items-center gap-3 text-sm font-medium text-neutral-300 transition hover:text-emerald-400"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-700 transition group-hover:border-emerald-400/40 group-hover:bg-emerald-500/10">
                <span className="transition-transform group-hover:-translate-x-0.5">
                  ←
                </span>
              </span>
              <span>Back to home</span>
            </a>

            <a href="/" className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/20 ring-1 ring-emerald-400/40">
                <span className="font-mono text-sm font-bold text-emerald-300">
                  H
                </span>
              </span>
              <span className="hidden font-mono text-sm font-bold tracking-wider sm:inline">
                HAMZA<span className="text-emerald-400">.</span>
              </span>
            </a>

            <a
              href="/#contact"
              className="hidden items-center gap-2 rounded-full bg-emerald-500 px-5 py-2 text-sm font-bold text-neutral-950 transition hover:bg-emerald-400 sm:inline-flex"
            >
              Hire me →
            </a>
          </div>
        </header>

        {/* ============ PAGE TITLE ============ */}
        <section className="px-6 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-emerald-400">
              <span className="h-px w-12 bg-emerald-400" />
              /// THE ARCHIVE
            </div>
            <h1 className="text-5xl font-black uppercase leading-[0.95] tracking-tighter md:text-7xl lg:text-8xl">
              Every
              <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 bg-clip-text text-transparent">
                project.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-400">
              Two years of design work — branding, cabinet announcement series,
              restaurant menus, social campaigns, and event graphics. Filter by
              category to narrow it down.
            </p>
          </div>
        </section>

        {/* ============ FILTER PILLS ============ */}
        <section className="sticky top-0 z-30 border-y border-neutral-800/70 bg-neutral-950/85 px-6 py-4 backdrop-blur md:px-10 lg:px-16">
          <div className="mx-auto flex max-w-7xl items-center gap-3 overflow-x-auto">
            {CATEGORIES.map((cat) => {
              const isActive = active === cat;
              const count =
                cat === "All"
                  ? ALL_PROJECTS.length
                  : ALL_PROJECTS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`group inline-flex flex-shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 ${
                    isActive
                      ? "border-emerald-400 bg-emerald-500/20 text-emerald-300"
                      : "border-neutral-700 text-neutral-300 hover:border-emerald-400/40 hover:bg-neutral-900/60 hover:text-emerald-300"
                  }`}
                >
                  {cat}
                  <span
                    className={`font-mono text-[10px] tracking-widest ${
                      isActive ? "text-emerald-400" : "text-neutral-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* ============ GRID ============ */}
        <section className="px-6 py-16 md:px-10 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div
              key={active}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4"
            >
              {filtered.map((p, i) => (
                <ProjectTile key={p.src} project={p} index={i} />
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="py-32 text-center font-mono text-sm text-neutral-500">
                No projects in this category yet.
              </div>
            )}

            <div className="mt-12 flex items-center justify-between border-t border-neutral-800 pt-6 font-mono text-xs tracking-widest text-neutral-500">
              <span>
                {filtered.length} {filtered.length === 1 ? "ITEM" : "ITEMS"}{" "}
                · {active.toUpperCase()}
              </span>
              <a
                href="/#contact"
                className="text-emerald-400 transition hover:text-emerald-300"
              >
                START A PROJECT →
              </a>
            </div>
          </div>
        </section>

        {/* ============ FOOTER ============ */}
        <footer className="border-t border-neutral-800 px-6 py-10 md:px-10 lg:px-16">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <div className="font-mono text-xs tracking-widest text-neutral-500">
              © {new Date().getFullYear()} MUHAMMAD HAMZA AWAIS
            </div>
            <a
              href="/"
              className="font-mono text-xs tracking-widest text-emerald-400 transition hover:text-emerald-300"
            >
              ← BACK TO HOME
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}

function ProjectTile({ project, index }) {
  return (
    <div
      className="group relative aspect-square overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900 opacity-0 animate-grid-reveal"
      style={{ animationDelay: `${Math.min(index * 0.03, 0.6)}s` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.src}
        alt={project.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/95 via-neutral-950/20 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Hover content */}
      <div className="absolute inset-0 flex flex-col justify-end p-4">
        <div className="translate-y-2 transform opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="font-mono text-[9px] tracking-[0.3em] text-emerald-400">
            {project.category.toUpperCase()}
          </div>
          <div className="mt-1 text-sm font-bold uppercase leading-tight tracking-tight text-neutral-100">
            {project.title}
          </div>
          <div className="mt-1 truncate text-[11px] text-neutral-400">
            {project.project}
          </div>
        </div>
      </div>

      {/* Always-visible index in corner */}
      <div className="absolute top-2 right-2 rounded bg-neutral-950/70 px-1.5 py-0.5 font-mono text-[9px] tracking-widest text-neutral-300 backdrop-blur transition group-hover:text-emerald-400">
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-emerald-400 transition-all duration-700 group-hover:w-full" />
    </div>
  );
}
