import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Portfolio from "./components/Portfolio";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-neutral-950">
      {/* Ambient radial glows */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-emerald-500/20 blur-[150px] animate-pulse-glow" />
        <div className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-teal-500/15 blur-[150px] animate-pulse-glow" />
        <div className="absolute bottom-0 left-1/3 h-[500px] w-[500px] rounded-full bg-violet-500/10 blur-[150px] animate-pulse-glow" />
      </div>

      <div className="relative z-10">
        <Hero />
        <Experience />
        <Portfolio />
        <Certificates />
        <Contact />
      </div>
    </main>
  );
}
