import { TESTIMONIALS } from '../data.js';
import Reveal from './Reveal.jsx';
import { Avatar, AVATARS } from './Art.jsx';

export default function Testimonials() {
  return (
    <section className="container-x pb-24">
      <Reveal><h2 className="mb-7 text-4xl sm:text-5xl">Happy brands</h2></Reveal>
      <div className="grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={i} delay={i * 130}>
            <figure className="card card-hover m-0 h-full">
              <blockquote className="mb-6 text-lg leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="flex items-center gap-3 text-sm text-muted">
                <Avatar {...AVATARS[(i + 1) % AVATARS.length]} className="h-11 w-11 flex-none rounded-full" />
                <span><b className="text-ink">{t.name}</b><br />{t.brand}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}