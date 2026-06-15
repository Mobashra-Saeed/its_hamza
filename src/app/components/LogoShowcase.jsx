"use client";

export default function LogoShowcase() {
    return (
        <section
            id="logo"
            className="relative border-t border-neutral-900 px-6 py-32 md:px-12 lg:px-20"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mb-12">
                    <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-emerald-400">
                        <span className="h-px w-12 bg-emerald-400" />
                        {'/// 04 — BRAND MARK'}
                    </div>
                    <h2 className="text-5xl font-black uppercase leading-none tracking-tighter md:text-7xl">
                        One mark.
                        <br />
                        <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                            Carries the brand.
                        </span>
                    </h2>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {/* Logo display */}
                    <div className="md:col-span-2">
                        <div className="group relative flex aspect-[16/10] items-center justify-center overflow-hidden border border-neutral-800 bg-neutral-900/40 p-12 backdrop-blur transition-all duration-500 hover:border-emerald-400/60">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/images/logo-menu.png"
                                alt="Logo design"
                                className="relative z-10 max-h-full max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                                loading="lazy"
                            />

                            {/* Glow on hover */}
                            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                                <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/20 blur-[80px]" />
                            </div>

                            {/* Corner accents */}
                            <div className="absolute top-4 left-4 h-6 w-6 border-t-2 border-l-2 border-emerald-400/40" />
                            <div className="absolute top-4 right-4 h-6 w-6 border-t-2 border-r-2 border-emerald-400/40" />
                            <div className="absolute bottom-4 left-4 h-6 w-6 border-b-2 border-l-2 border-emerald-400/40" />
                            <div className="absolute bottom-4 right-4 h-6 w-6 border-b-2 border-r-2 border-emerald-400/40" />
                        </div>
                    </div>

                    {/* Description */}
                    <div className="md:col-span-1 flex flex-col justify-between">
                        <div>
                            <div className="font-mono text-xs tracking-[0.3em] text-emerald-400">
                            {'/// MARK'}
                        </div>
                            <h3 className="mt-3 text-3xl font-black uppercase tracking-tight md:text-4xl">
                                Custom Logo
                            </h3>
                            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                                Original brand mark — designed from concept through final delivery.
                                Built with attention to negative space, scalability, and how the
                                shape reads in both color and monochrome contexts.
                            </p>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-neutral-800 pt-6">
                            <div>
                                <div className="font-mono text-[10px] tracking-widest text-neutral-500">
                                    TYPE
                                </div>
                                <div className="mt-1 text-sm text-neutral-200">Wordmark</div>
                            </div>
                            <div>
                                <div className="font-mono text-[10px] tracking-widest text-neutral-500">
                                    FORMAT
                                </div>
                                <div className="mt-1 text-sm text-neutral-200">PNG · Vector</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
