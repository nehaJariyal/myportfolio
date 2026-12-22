import { Reveal } from './Reveal';
import { education } from '../data';

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-sm text-emerald-400">Education</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Academic background
          </h2>
          <p className="mt-3 text-zinc-400">Always learning.</p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 gap-5">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 100}>
              <div className="card-hover rounded-xl card-border bg-ink-900/70 p-6 h-full flex flex-col">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-400">
                    {e.period}
                  </span>
                  <span
                    className={`font-mono text-xs ${
                      e.status === 'In progress' ? 'text-yellow-400' : 'text-zinc-500'
                    }`}
                  >
                    · {e.status}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{e.degree}</h3>
                <p className="mt-1 text-sm text-zinc-400">{e.school}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
