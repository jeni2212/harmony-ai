import Link from "next/link";
import {
  Wand2, Music, Library, Zap, Shield, Globe,
  ChevronRight, Check, Sparkles, Waves, Headphones, Radio,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { GENRE_EMOJI } from "@/lib/utils";

const FEATURES = [
  {
    icon: Wand2,
    title: "AI-Powered Composition",
    description: "Powered by Meta's MusicGen model — state-of-the-art AI that transforms text descriptions into rich audio.",
    color: "from-aurora-500 to-neon-purple",
  },
  {
    icon: Globe,
    title: "10 Genres, 7 Moods",
    description: "From Tamil Folk to Cinematic orchestration. Whether you need Lo-fi focus music or epic soundscapes.",
    color: "from-neon-pink to-aurora-500",
  },
  {
    icon: Zap,
    title: "Instant Generation",
    description: "Get your custom track in under 30 seconds. Download as WAV, ready for your projects.",
    color: "from-neon-gold to-neon-pink",
  },
  {
    icon: Library,
    title: "Music Library",
    description: "Every generation is saved to your personal library. Search, filter, replay, and delete anytime.",
    color: "from-neon-cyan to-aurora-500",
  },
  {
    icon: Shield,
    title: "Fully Private",
    description: "Your prompts and generations stay on your instance. No data shared with third parties.",
    color: "from-aurora-600 to-neon-cyan",
  },
  {
    icon: Headphones,
    title: "High Quality WAV",
    description: "All outputs are generated as lossless WAV files — perfect for production and creative work.",
    color: "from-neon-purple to-neon-pink",
  },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Describe Your Music", desc: "Type what you want — a mood, scene, or vibe. The more detail, the better." },
  { step: "02", title: "Select Genre & Mood",  desc: "Pick from 10 genres and 7 moods to guide the AI's composition direction." },
  { step: "03", title: "Generate",             desc: "Hit Generate and let MusicGen compose your track in seconds." },
  { step: "04", title: "Download & Use",       desc: "Listen, refine, download as WAV, or save to your library." },
];

const GENRES = [
  "Lo-fi", "EDM", "Pop", "Rock", "Classical",
  "Jazz", "Hip-Hop", "Tamil Folk", "Cinematic", "Ambient",
];

export default function HomePage() {
  return (
    <div className="pt-16">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-aurora-600/8 blur-[120px]" />
          <div className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full bg-neon-purple/6 blur-[80px]" />
          <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-neon-cyan/5 blur-[60px]" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center py-24">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-neon-cyan/20 text-neon-cyan text-xs font-medium mb-8 animate-fade-in">
            <Sparkles size={11} />
            Powered by MusicGen (facebook/musicgen-small)
          </div>

          {/* Headline */}
          <h1 className="font-display font-800 text-5xl sm:text-6xl md:text-7xl leading-tight tracking-tight mb-6 animate-slide-up">
            Create Music with
            <br />
            <span className="gradient-text">Artificial Intelligence</span>
          </h1>

          <p className="text-white/50 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Describe the music you hear in your head. Harmony AI composes it —
            any genre, any mood, in seconds.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link
              href="/generate"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-aurora-600 to-neon-purple text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-2xl shadow-aurora-600/30 animate-glow"
            >
              <Wand2 size={16} />
              Start Generating
              <ChevronRight size={14} />
            </Link>
            <Link
              href="/library"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl glass text-white/70 font-medium text-sm hover:text-white hover:bg-white/8 transition-all border border-white/8"
            >
              <Library size={15} />
              Browse Library
            </Link>
          </div>

          {/* Genre pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-14 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            {GENRES.map((genre) => (
              <span
                key={genre}
                className="px-3 py-1.5 rounded-full glass text-white/40 text-xs border border-white/5 hover:border-white/15 hover:text-white/70 transition-all cursor-default"
              >
                {GENRE_EMOJI[genre]} {genre}
              </span>
            ))}
          </div>

          {/* Floating waveform decoration */}
          <div className="flex justify-center items-end gap-1 h-12 mt-16 opacity-20 animate-float">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className="waveform-bar"
                style={{
                  height: `${12 + Math.sin(i * 0.7) * 18 + Math.cos(i * 1.3) * 10}px`,
                  animationDelay: `${i * 0.06}s`,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-700 text-3xl sm:text-4xl text-white mb-3">
              Everything You Need
            </h2>
            <p className="text-white/40 max-w-lg mx-auto">
              Professional AI music generation in a beautifully simple interface.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(({ icon: Icon, title, description, color }) => (
              <div key={title} className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all group">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon size={18} className="text-white" />
                </div>
                <h3 className="font-display font-600 text-white text-sm mb-2">{title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-700 text-3xl sm:text-4xl text-white mb-3">
              How It Works
            </h2>
            <p className="text-white/40">Generate your first track in under a minute.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_IT_WORKS.map(({ step, title, desc }, i) => (
              <div key={step} className="relative">
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(100%_+_10px)] right-0 h-px bg-gradient-to-r from-white/10 to-transparent w-[calc(100%_-_20px)]" />
                )}
                <div className="glass rounded-2xl p-6 border border-white/5 h-full">
                  <div className="font-display font-800 text-4xl gradient-text mb-4 opacity-60">{step}</div>
                  <h3 className="font-display font-600 text-white text-sm mb-2">{title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/generate"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-aurora-600 to-neon-purple text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-xl shadow-aurora-600/25"
            >
              <Waves size={15} />
              Try It Now
            </Link>
          </div>
        </div>
      </section>

      {/* ── Pricing ──────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6" id="pricing">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display font-700 text-3xl sm:text-4xl text-white mb-3">
              Simple Pricing
            </h2>
            <p className="text-white/40">No hidden fees. No credit card required.</p>
          </div>

          <div className="glass-strong rounded-3xl p-8 border border-neon-cyan/20 relative overflow-hidden">
            {/* Glow */}
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-aurora-600/10 blur-3xl pointer-events-none" />

            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-cyan to-aurora-500 flex items-center justify-center">
                <Radio size={18} className="text-void-950" />
              </div>
              <div>
                <h3 className="font-display font-700 text-white text-xl">Free Plan</h3>
                <p className="text-white/40 text-sm">Everything you need to get started</p>
              </div>
              <div className="ml-auto">
                <span className="font-display font-800 text-4xl text-white">$0</span>
                <span className="text-white/30 text-sm">/month</span>
              </div>
            </div>

            <div className="h-px bg-white/5 my-6" />

            <ul className="space-y-3 mb-8">
              {[
                "Unlimited music generation",
                "10 genres, 7 moods",
                "Up to 30 seconds per track",
                "WAV download",
                "Personal music library",
                "Search & filter history",
                "Self-hosted & private",
              ].map((f) => (
                <li key={f} className="flex items-center gap-3 text-white/70 text-sm">
                  <Check size={14} className="text-neon-cyan flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href="/generate"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-neon-cyan to-aurora-500 text-void-950 font-bold text-sm hover:opacity-90 transition-opacity"
            >
              <Zap size={15} />
              Get Started Free
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
