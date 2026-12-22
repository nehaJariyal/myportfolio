import { useState } from 'react';
import { Mail, Send, MapPin } from 'lucide-react';
import { Reveal } from './Reveal';
import { profile } from '../data';

export default function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'a visitor'}`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="connect" className="py-24 bg-ink-900/40 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-sm text-emerald-400">Get in Touch</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Let's build something great together.
          </h2>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-2 gap-10 items-start">
          <Reveal delay={100}>
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-mono text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Open to opportunities
              </div>
              <h3 className="text-2xl font-semibold text-white">Have an idea? Let's talk.</h3>
              <p className="text-zinc-400 leading-relaxed max-w-md">
                Hiring, building a backend, or want to compare notes on microservices? My inbox
                is open.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 text-zinc-300 hover:text-emerald-400 transition-colors"
                >
                  <span className="w-10 h-10 rounded-lg card-border bg-ink-800 flex items-center justify-center">
                    <Mail size={18} />
                  </span>
                  <span className="text-sm break-all">{profile.email}</span>
                </a>
                <div className="flex items-center gap-3 text-zinc-300">
                  <span className="w-10 h-10 rounded-lg card-border bg-ink-800 flex items-center justify-center">
                    <MapPin size={18} />
                  </span>
                  <span className="text-sm">{profile.location}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <form onSubmit={submit} className="rounded-xl card-border bg-ink-900/70 p-6 sm:p-8">
              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-lg bg-ink-800 card-border px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/40 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-zinc-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full rounded-lg bg-ink-800 card-border px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/40 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-ink-950 hover:bg-emerald-400 transition-all hover:shadow-lg hover:shadow-emerald-500/25"
                >
                  Send Message <Send size={16} />
                </button>
                {sent && (
                  <p className="text-sm text-emerald-400 text-center">
                    Your email app should open now — thank you!
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
