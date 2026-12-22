import { Github, Mail, ArrowUp } from 'lucide-react';
import { navLinks, profile } from '../data';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-950">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row md:justify-between gap-10">
          <div className="max-w-sm">
            <span className="font-mono text-lg font-bold text-white">{profile.initials}.</span>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
              Backend developer at Antier Solutions. Based in Himachal Pradesh, India.
            </p>
            <div className="mt-5 flex gap-2">
              <a
                href={`https://github.com/`}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-lg card-border text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                aria-label="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="w-9 h-9 flex items-center justify-center rounded-lg card-border text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                aria-label="Email"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-16 gap-y-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">
                Navigation
              </p>
              <ul className="space-y-2">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">
                Elsewhere
              </p>
              <ul className="space-y-2">
                <li>
                  <a
                    href={`https://github.com/`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex items-center justify-between">
          <p className="text-xs text-zinc-500">© 2026 Neha Kumari. All rights reserved.</p>
          <a
            href="#home"
            className="w-9 h-9 flex items-center justify-center rounded-lg card-border text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
