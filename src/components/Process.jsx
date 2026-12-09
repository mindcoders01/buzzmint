import { STEPS } from '../data.js';
import Reveal from './Reveal.jsx';

export default function Process() {
  return (
    <section id="process" className="container-x py-24">
      <Reveal>
        <span className="eyebrow">How we work</span>
        <h2 className="mb-8 mt-2.5 text-4xl sm:text-5xl">Easy as 1, 2, 3, 4</h2>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 120}>
            <div className="card card-hover group h-full">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-violet-soft font-display text-[15px] font-bold text-violet transition duration-300 group-hover:scale-110 group-hover:bg-violet group-hover:text-white">{s.n}</span>
              <h3 className="mb-2.5 mt-3.5 text-2xl">{s.t}</h3>
              <p className="leading-relaxed text-muted">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}