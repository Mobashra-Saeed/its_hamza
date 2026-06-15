"use client";

import { useState } from "react";

const SOCIALS = [
  {
    label: "EMAIL",
    value: "muhammadhamzaawais7@gmail.com",
    href: "mailto:muhammadhamzaawais7@gmail.com",
    external: false,
  },
  {
    label: "PHONE",
    value: "0311-0619854",
    href: "tel:+923110619854",
    external: false,
  },
  {
    label: "FIVERR",
    value: "Hire on Fiverr",
    href: "https://www.fiverr.com/s/xX1Kjkq",
    external: true,
  },
  {
    label: "INSTAGRAM",
    value: "@hamzaawais03",
    href: "https://www.instagram.com/hamzaawais03",
    external: true,
  },
  {
    label: "LOCATION",
    value: "Kot Mithan, Rajanpur, PK",
    href: "#",
    external: false,
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `New project inquiry from ${form.name}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:muhammadhamzaawais7@gmail.com?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <section
      id="contact"
      className="relative border-t border-neutral-800 px-6 py-28 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-violet-400">
            <span className="h-px w-12 bg-violet-400" />
            /// CONTACT
          </div>
          <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-tighter md:text-7xl lg:text-8xl">
            Let&apos;s
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-violet-400 bg-clip-text text-transparent">
              build something
            </span>
            <br />
            loud.
          </h2>
        </div>

        <div className="grid gap-16 md:grid-cols-2">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="font-mono text-xs tracking-[0.3em] text-emerald-400">
              /// SEND A MESSAGE
            </div>

            <div className="space-y-1">
              <label className="font-mono text-[10px] tracking-widest text-neutral-500">
                NAME
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border-b border-neutral-700 bg-transparent py-3 text-lg outline-none transition focus:border-emerald-400"
                placeholder="Your name"
              />
            </div>

            <div className="space-y-1">
              <label className="font-mono text-[10px] tracking-widest text-neutral-500">
                EMAIL
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border-b border-neutral-700 bg-transparent py-3 text-lg outline-none transition focus:border-emerald-400"
                placeholder="you@domain.com"
              />
            </div>

            <div className="space-y-1">
              <label className="font-mono text-[10px] tracking-widest text-neutral-500">
                MESSAGE
              </label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                className="w-full resize-none border-b border-neutral-700 bg-transparent py-3 text-lg outline-none transition focus:border-emerald-400"
                placeholder="Tell me about the project..."
              />
            </div>

            <button
              type="submit"
              className="group inline-flex items-center gap-3 rounded-full bg-emerald-500 px-8 py-4 text-sm font-bold text-neutral-950 transition hover:bg-emerald-400 hover:shadow-[0_0_30px_rgba(16,185,129,0.4)]"
            >
              {status === "sent" ? "MESSAGE READY →" : "SEND IT →"}
            </button>
          </form>

          {/* Social nodes */}
          <div className="space-y-7">
            <div className="font-mono text-xs tracking-[0.3em] text-teal-400">
              /// CHANNELS
            </div>
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.external ? "_blank" : undefined}
                rel={s.external ? "noopener noreferrer" : undefined}
                className="group block border-b border-neutral-800 pb-5 transition hover:border-emerald-400/60"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.3em] text-neutral-500 group-hover:text-emerald-400">
                      {s.label}
                    </div>
                    <div className="mt-2 text-lg font-medium text-neutral-100 transition group-hover:text-emerald-300 md:text-xl">
                      {s.value}
                    </div>
                  </div>
                  {s.external && (
                    <span className="font-mono text-xs text-neutral-500 transition group-hover:text-emerald-400">
                      ↗
                    </span>
                  )}
                </div>
              </a>
            ))}

            <div className="pt-4">
              <div className="font-mono text-xs tracking-[0.3em] text-neutral-500">
                /// LANGUAGES
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {["English", "Urdu", "Saraiki"].map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-neutral-700 px-3 py-1 font-mono text-xs tracking-widest text-neutral-300"
                  >
                    {lang.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-neutral-800 pt-8 md:flex-row md:items-center">
          <div className="font-mono text-xs tracking-widest text-neutral-500">
            © {new Date().getFullYear()} MUHAMMAD HAMZA AWAIS — ALL RIGHTS
            RESERVED
          </div>
          <div className="font-mono text-xs tracking-widest text-neutral-500">
            DESIGNED &amp; SHIPPED FROM PAKISTAN ✦
          </div>
        </footer>
      </div>
    </section>
  );
}
