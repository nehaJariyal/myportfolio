import { useEffect, useState } from 'react';
import { Menu, X, Github, Mail } from 'lucide-react';
import { navLinks, profile } from '../data';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink-950/85 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-lg bg-emerald-500 text-ink-950 font-mono font-bold flex items-center justify-center text-sm group-hover:scale-105 transition-transform">
            {profile.initials}
          </span>
          <span className="font-semibold text-white hidden sm:block">Neha</span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 text-sm text-zinc-400 hover:text-white rounded-md hover:bg-white/5 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            href={`https://github.com/`}
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 flex items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="ml-1 px-4 py-2 rounded-lg bg-emerald-500 text-ink-950 text-sm font-semibold hover:bg-emerald-400 transition-colors"
          >
            Hire Me
          </a>
        </div>

        <button
          className="md:hidden w-9 h-9 flex items-center justify-center text-zinc-300"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-ink-950/95 backdrop-blur-md border-b border-white/10">
          <nav className="px-6 py-4 flex flex-col gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 text-sm text-zinc-300 hover:text-white rounded-md hover:bg-white/5 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 px-4 py-2.5 rounded-lg bg-emerald-500 text-ink-950 text-sm font-semibold text-center"
            >
              Hire Me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
