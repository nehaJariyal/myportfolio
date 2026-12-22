import { Reveal } from './Reveal';
import { marqueeSkills } from '../data';

export function Marquee() {
  return (
    <div className="marquee-mask overflow-hidden border-y border-white/5 bg-ink-900/60 py-5">
      <div className="flex w-max animate-marquee gap-4">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-4" aria-hidden={copy === 1}>
            {marqueeSkills.map((skill) => (
              <span
                key={`${copy}-${skill}`}
                className="whitespace-nowrap rounded-full border border-white/10 bg-ink-800 px-5 py-2 font-mono text-sm text-zinc-300"
              >
                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-16">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[420px] bg-emerald-500/15 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Software Developer @ Antier Solutions
            </div>

            <h1 className="mt-6 text-5xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Neha Kumari
            </h1>
            <p className="mt-4 text-lg text-zinc-400 leading-relaxed max-w-md">
              Always building. Always the cleaner design. Always services that scale.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:Nehajariyal2001@gmail.com"
                className="px-6 py-3 rounded-lg bg-emerald-500 text-ink-950 font-semibold hover:bg-emerald-400 transition-all hover:shadow-lg hover:shadow-emerald-500/25"
              >
                Hire Me
              </a>
              <a
                href="#projects"
                className="px-6 py-3 rounded-lg border border-white/15 text-white font-semibold hover:border-emerald-500/50 hover:text-emerald-400 transition-colors"
              >
                View Projects
              </a>
            </div>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: '150ms' }}>
            <div className="rounded-xl overflow-hidden card-border bg-ink-900/90 backdrop-blur shadow-2xl shadow-black/50">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-ink-800">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 font-mono text-xs text-zinc-500">neha@dev — zsh</span>
              </div>
              <div className="p-5 font-mono text-sm leading-7">
                <p>
                  <span className="text-emerald-400">neha@dev</span>
                  <span className="text-zinc-500"> ~ %</span>{' '}
                  <span className="text-zinc-200">whoami</span>
                </p>
                <p className="text-white font-semibold">Neha Kumari</p>
                <p className="mt-2">
                  <span className="text-emerald-400">neha@dev</span>
                  <span className="text-zinc-500"> ~ %</span>{' '}
                  <span className="text-zinc-200">./stats --summary</span>
                </p>
                <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1">
                  {[
                    ['Years Exp', '2+'],
                    ['Tech Stack', '20+'],
                    ['API Styles', 'REST, gRPC'],
                    ['Focus', 'Microservices'],
                  ].map(([k, v]) => (
                    <p key={k} className="truncate">
                      <span className="text-zinc-500">{k}: </span>
                      <span className="text-emerald-400">{v}</span>
                    </p>
                  ))}
                </div>
                <p className="mt-2">
                  <span className="text-emerald-400">neha@dev</span>
                  <span className="text-zinc-500"> ~ %</span>{' '}
                  <span className="inline-block w-2.5 h-4 bg-emerald-400 align-middle animate-blink" />
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 font-mono text-xs text-zinc-500">
              <span className="animate-bounce inline-block">↓</span> Scroll
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
