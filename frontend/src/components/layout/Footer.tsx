import Link from "next/link";
import { Music, Github, Twitter, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-aurora-500 to-neon-purple flex items-center justify-center">
                <Music size={14} className="text-white" />
              </div>
              <span className="font-display font-700 text-base">
                Harmony <span className="gradient-text">AI</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Generate unique music tracks with the power of AI. From lo-fi to cinematic — 
              your creative sound, instantly.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-3">Product</h4>
            <ul className="space-y-2">
              {[
                { href: "/generate", label: "Generate Music" },
                { href: "/library",  label: "Library" },
                { href: "/about",    label: "About" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-white/40 hover:text-white/80 text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Genres */}
          <div>
            <h4 className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-3">Genres</h4>
            <ul className="space-y-2">
              {["Lo-fi", "EDM", "Classical", "Jazz", "Cinematic", "Tamil Folk"].map(g => (
                <li key={g}>
                  <span className="text-white/40 text-sm">{g}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs flex items-center gap-1">
            Built with <Heart size={11} className="text-neon-pink fill-neon-pink" /> using MusicGen & Next.js
          </p>
          <div className="flex items-center gap-3">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer"
              className="text-white/30 hover:text-white/70 transition-colors">
              <Github size={16} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
              className="text-white/30 hover:text-white/70 transition-colors">
              <Twitter size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
