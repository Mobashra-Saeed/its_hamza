"use client";

const CERTIFICATES = [
    { src: "/images/cert-1.jpg", title: "Certificate 01" },
    { src: "/images/cert-2.jpg", title: "Certificate 02" },
    { src: "/images/cert-3.jpg", title: "Certificate 03" },
    { src: "/images/cert-4.jpg", title: "Certificate 04" },
    { src: "/images/cert-5.jpg", title: "Certificate 05" },
    { src: "/images/cert-6.jpg", title: "Certificate 06" },
];

export default function Certificates() {
    return (
        <section
            id="certificates"
            className="relative border-t border-neutral-900 px-6 py-32 md:px-12 lg:px-20"
        >
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-violet-400">
                            <span className="h-px w-12 bg-violet-400" />
                            {'/// 05 — CREDENTIALS'}
                        </div>
                        <h2 className="text-5xl font-black uppercase leading-none tracking-tighter md:text-7xl">
                            Receipts.
                            <br />
                            <span className="bg-gradient-to-r from-violet-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
                                Not just talk.
                            </span>
                        </h2>
                    </div>
                    <p className="max-w-sm text-sm leading-relaxed text-neutral-400">
                        Certifications, workshop completions, and recognitions earned along the
                        way — the paper trail behind the practice.
                    </p>
                </div>

                {/* Certificate grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {CERTIFICATES.map((cert, i) => (
                        <div
                            key={cert.src}
                            className="group relative aspect-[4/3] overflow-hidden border border-neutral-800 bg-neutral-900 transition-all duration-500 hover:border-violet-400/60"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={cert.src}
                                alt={cert.title}
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

                            <div className="absolute top-4 right-4 font-mono text-xs tracking-widest text-neutral-300 transition group-hover:text-violet-400">
                                {'/// '}
                                {String(i + 1).padStart(2, "0")}
                            </div>

                            <div className="absolute bottom-4 left-4 right-4 translate-y-2 transform opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                                <div className="font-mono text-[10px] tracking-[0.3em] text-violet-400">
                                    CERTIFICATE
                                </div>
                                <div className="mt-1 text-sm font-bold uppercase tracking-tight text-neutral-100">
                                    {cert.title}
                                </div>
                            </div>

                            <div className="absolute bottom-0 left-0 h-px w-0 bg-violet-400 transition-all duration-700 group-hover:w-full" />
                        </div>
                    ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-neutral-800 pt-6 font-mono text-xs tracking-widest text-neutral-500">
                    <span>{CERTIFICATES.length} CERTIFICATIONS · VERIFIED</span>
                    <span className="text-violet-400">✦</span>
                </div>
            </div>
        </section>
    );
}
