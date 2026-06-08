import Link from "next/link";
import { Music, Cpu, Database, Globe, Github, Wand2, Layers, Zap } from "lucide-react";
import { Footer } from "@/components/layout/Footer";

const TECH_STACK = [
  { category: "Frontend",  items: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend",   items: ["FastAPI (Python)", "SQLAlchemy", "SQLite", "Uvicorn"] },
  { category: "AI Model",  items: ["facebook/musicgen-small", "HuggingFace Transformers", "PyTorch"] },
  { category: "Deployment",items: ["Vercel (Frontend)", "Railway (Backend)", "Docker"] },
];

const TEAM = [
  {
    name: "MusicGen",
    role: "AI Backbone",
    desc: "Meta's state-of-the-art text-to-music model trained on diverse musical genres and styles.",
    icon: Cpu,
    color: "from-aurora-500 to-neon-purple",
  },
  {
    name: "FastAPI",
    role: "Backend",
    desc: "High-performance async Python API handling generation requests, history, and audio serving.",
    icon: Zap,
    color: "from-neon-cyan to-aurora-500",
  },
  {
    name: "Next.js 15",
    role: "Frontend",
    desc: "Modern React framework delivering a blazing-fast, server-component powered UI.",
    icon: Layers,
    color: "from-neon-pink to-neon-purple",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-aurora-500 to-neon-purple flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-aurora-500/30 animate-glow">
            <Music size={28} className="text-white" />
          </div>
          <h1 className="font-display font-800 text-4xl sm:text-5xl text-white mb-5">
            About <span className="gradient-text">Harmony AI</span>
          </h1>
          <p className="text-white/50 text-lg leading-relaxed">
            Harmony AI is an open-source AI music generation platform that brings 
            the power of Meta's MusicGen model to a beautiful, production-ready interface. 
            Describe any sound — and hear it come to life.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="glass-strong rounded-3xl p-8 sm:p-12 border border-white/8">
            <h2 className="font-display font-700 text-2xl text-white mb-4">Our Mission</h2>
            <p className="text-white/50 text-base leading-relaxed mb-4">
              Music is universal. But not everyone has the training or resources to produce it. 
              Harmony AI democratizes music creation — giving creators, developers, filmmakers, 
              and enthusiasts a tool to generate high-quality, unique music from nothing but words.
            </p>
            <p className="text-white/50 text-base leading-relaxed">
              Built with an open-source stack, Harmony AI is fully self-hostable. Your creative 
              work stays yours — no cloud lock-in, no licensing fees, no strings attached.
            </p>
          </div>
        </div>
      </section>

      {/* Core components */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-700 text-2xl sm:text-3xl text-white mb-8 text-center">
            Powered By
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {TEAM.map(({ name, role, desc, icon: Icon, color }) => (
              <div key={name} className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all group">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="font-display font-700 text-white text-base mb-0.5">{name}</h3>
                <p className="text-white/30 text-xs mb-3 uppercase tracking-wider">{role}</p>
                <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-700 text-2xl sm:text-3xl text-white mb-8 text-center">
            Tech Stack
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {TECH_STACK.map(({ category, items }) => (
              <div key={category} className="glass rounded-2xl p-5 border border-white/5">
                <h3 className="font-display font-600 text-white/70 text-xs uppercase tracking-wider mb-3">{category}</h3>
                <ul className="space-y-1.5">
                  {items.map((item) => (
                    <li key={item} className="text-white/50 text-xs leading-snug">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Source */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="glass-strong rounded-3xl p-8 border border-neon-cyan/15">
            <Globe size={28} className="text-neon-cyan mx-auto mb-4" />
            <h2 className="font-display font-700 text-xl text-white mb-2">Open Source</h2>
            <p className="text-white/40 text-sm mb-6 leading-relaxed">
              Harmony AI is built in the open. Star it on GitHub, self-host it, 
              contribute improvements, or fork it for your own projects.
            </p>
            <div className="flex items-center justify-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass text-white/70 hover:text-white text-sm transition-all border border-white/8"
              >
                <Github size={15} />
                View on GitHub
              </a>
              <Link
                href="/generate"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-aurora-600 to-neon-purple text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <Wand2 size={14} />
                Start Creating
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Genres supported */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-700 text-2xl sm:text-3xl text-white mb-3">
            Supported Genres &amp; Moods
          </h2>
          <p className="text-white/40 mb-8">From traditional Tamil Folk to electronic EDM — all in one platform.</p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "🌙 Lo-fi","⚡ EDM","🎤 Pop","🎸 Rock","🎻 Classical",
              "🎷 Jazz","🎧 Hip-Hop","🥁 Tamil Folk","🎬 Cinematic","🌊 Ambient",
              "😊 Happy","😢 Sad","⚡ Energetic","🧘 Relaxing","🔥 Epic","💖 Romantic","💪 Motivational",
            ].map((tag) => (
              <span key={tag} className="px-3 py-1.5 rounded-full glass text-white/50 text-sm border border-white/6 hover:text-white/80 transition-colors cursor-default">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
