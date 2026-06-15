"use client";

const accentMap = {
    emerald: {
        text: "text-emerald-400",
        bg: "from-emerald-400 to-teal-400",
        line: "bg-emerald-400",
        border: "hover:border-emerald-400/60",
    },
    teal: {
        text: "text-teal-400",
        bg: "from-teal-400 to-emerald-400",
        line: "bg-teal-400",
        border: "hover:border-teal-400/60",
    },
    violet: {
        text: "text-violet-400",
        bg: "from-violet-400 to-teal-400",
        line: "bg-violet-400",
        border: "hover:border-violet-400/60",
    },
};

export default function ProjectCategory({
    index,
    title,
    subtitle,
    client,
    year,
    description,
    accent,
    images,
}) {
    const a = accentMap[accent];

    return (
        <div className="border-t border-neutral-900 px-6 py-24 md:px-12 lg:px-20">
            <div className="mx-auto max-w-7xl">
                {/* Category header */}
                <div className="mb-12 grid gap-6 md:grid-cols-12 md:gap-12">
                    <div className="md:col-span-2">
                        <div className={`font-mono text-xs tracking-[0.3em] ${a.text}`}>
                            {'/// '}
                            {index}
                        </div>
                        <div className="mt-2 font-mono text-xs text-neutral-500">{year}</div>
                    </div>

                    <div className="md:col-span-6">
                        <h3 className="text-4xl font-black uppercase leading-none tracking-tighter md:text-6xl">
                            <span className={`bg-gradient-to-r ${a.bg} bg-clip-text text-transparent`}>
                                {title}
                            </span>
                        </h3>
                        <div className={`mt-3 font-mono text-xs tracking-widest ${a.text}`}>
                            {subtitle.toUpperCase()}
                        </div>
                    </div>

                    <div className="md:col-span-4">
                        <div className="font-mono text-[10px] tracking-[0.25em] text-neutral-500">
                            {'/// CLIENT'}
                        </div>
                        <div className="mt-2 text-sm text-neutral-300">{client}</div>
                        <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                            {description}
                        </p>
                    </div>
                </div>

                {/* Image grid */}
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                    {images.map((src, i) => (
                        <div
                            key={src}
                            className={`group relative aspect-square overflow-hidden border border-neutral-800 bg-neutral-900 transition-all duration-500 ${a.border}`}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={src}
                                alt={`${title} — image ${i + 1}`}
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-90" />
                            <div className="absolute bottom-3 left-3 font-mono text-[10px] tracking-widest text-neutral-300 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                                {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
                            </div>
                            <div className={`absolute bottom-0 left-0 h-px w-0 transition-all duration-700 group-hover:w-full ${a.line}`} />
                        </div>
                    ))}
                </div>

                {/* Footer line */}
                <div className="mt-6 flex items-center justify-between font-mono text-xs tracking-widest text-neutral-500">
                    <span>{images.length} ASSETS · DELIVERED</span>
                    <span className={a.text}>✦</span>
                </div>
            </div>
        </div>
    );
}
