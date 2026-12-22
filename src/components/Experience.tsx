import { Reveal } from './Reveal';
import { experience } from '../data';

function StrongText({ text, strong }: { text: string; strong: string[] }) {
  const pattern = new RegExp(`(${strong.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return (
    <>
      {text.split(pattern).map((part, i) =>
        strong.includes(part) ? (
          <strong key={i} className="text-white font-semibold">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-sm text-emerald-400">Experience</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Where I've shipped
          </h2>
          <p className="mt-3 text-zinc-400">Backend work on payroll and banking products.</p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 relative pl-6 sm:pl-8 border-l-2 border-white/10 ml-2">
            <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
            <div className="card-hover rounded-xl card-border bg-ink-900/70 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 justify-between">
                <div>
                  <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-400">
                    {experience.period}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-white">{experience.title}</h3>
                  <p className="mt-1 text-sm text-zinc-400">{experience.company}</p>
                </div>
              </div>
              <ul className="mt-6 space-y-3">
                {experience.points.map((p, i) => (
                  <li key={i} className="flex gap-3 text-sm text-zinc-400 leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-500/70 shrink-0" />
                    <span>
                      <StrongText text={p.text} strong={p.strong} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
