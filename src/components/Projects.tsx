import { Reveal } from './Reveal';
import { projects } from '../data';

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-sm text-emerald-400">Featured Work</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Things I've built
          </h2>
          <p className="mt-3 text-zinc-400">Production work, from service design to deployment.</p>
        </Reveal>

        <div className="mt-12 grid gap-6">
          {projects.map((p) => (
            <Reveal key={p.title}>
              <div className="card-hover rounded-xl card-border bg-ink-900/70 p-6 sm:p-8">
                <div className="flex items-start gap-5">
                  <span className="text-4xl shrink-0">{p.icon}</span>
                  <div className="min-w-0">
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-400">
                      {p.tag}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold text-white">{p.title}</h3>
                    <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{p.text}</p>
                    <ul className="mt-4 space-y-2">
                      {p.points.map((pt, i) => (
                        <li key={i} className="flex gap-3 text-sm text-zinc-400 leading-relaxed">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-500/70 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-ink-800 border border-white/5 px-2.5 py-1 font-mono text-xs text-zinc-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
