import { Reveal } from './Reveal';
import { skillGroups } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-ink-900/40 border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-sm text-emerald-400">Skills & Stack</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Technologies I work with
          </h2>
          <p className="mt-3 text-zinc-400">What I reach for when there's something to ship.</p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 gap-5">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.name} delay={gi * 80}>
              <div className="card-hover rounded-xl card-border bg-ink-900/70 p-6 h-full">
                <h3 className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                  {group.name}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-white/10 bg-ink-800 px-3.5 py-1.5 text-sm text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-400 transition-colors cursor-default"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
