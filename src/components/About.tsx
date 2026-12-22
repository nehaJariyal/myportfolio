import { Reveal } from './Reveal';
import { profileFields, traits } from '../data';

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-sm text-emerald-400">About Me</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Building services, one API at a time.
          </h2>
          <p className="mt-3 text-zinc-400 max-w-xl">
            Backend developer focused on microservices, clean APIs and reliable data.
          </p>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-2 gap-8 items-start">
          <Reveal delay={100}>
            <div className="rounded-xl card-border bg-ink-900/70 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-ink-800">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 font-mono text-xs text-zinc-500">about.md</span>
              </div>
              <div className="p-6 font-mono text-sm leading-8 text-zinc-300">
                <p>
                  <span className="text-emerald-400">#</span> I'm a backend developer with{' '}
                  <span className="text-emerald-400">2+ years</span> of experience building
                  scalable, production-grade services in Node.js, Express.js and TypeScript.
                </p>
                <p className="mt-4">
                  At Antier Solutions I build payroll and banking platforms with on-chain token
                  minting and burning, using microservices that talk over gRPC and Kafka.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="rounded-xl card-border bg-ink-900/70 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-ink-800">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 font-mono text-xs text-zinc-500">profile.json</span>
              </div>
              <div className="p-6 font-mono text-sm">
                <span className="text-zinc-500">{'{'}</span>
                <div className="pl-4">
                  {profileFields.map((f) => (
                    <p key={f.key} className="leading-7">
                      <span className="text-sky-400">"{f.key}"</span>
                      <span className="text-zinc-500">: </span>
                      <span className="text-emerald-400">"{f.value}"</span>
                      {f.key !== 'email' && <span className="text-zinc-500">,</span>}
                    </p>
                  ))}
                </div>
                <span className="text-zinc-500">{'}'}</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {traits.map((t, i) => (
            <Reveal key={t.title} delay={i * 80}>
              <div className="card-hover rounded-xl card-border bg-ink-900/70 p-6 h-full">
                <span className="text-3xl">{t.icon}</span>
                <h3 className="mt-4 font-semibold text-white">{t.title}</h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
