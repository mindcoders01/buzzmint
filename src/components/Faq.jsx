import { FAQS } from '../data.js';
import Reveal from './Reveal.jsx';

export default function Faq() {
  return (
    <section id="faq" className="container-x pb-24">
      <Reveal><h2 className="mb-7 text-4xl sm:text-5xl">FAQ</h2></Reveal>
      <div className="grid max-w-[860px] gap-3">
        {FAQS.map((f, i) => (
          <Reveal key={f.q} delay={i * 80}>
            <details open={i === 0} className="rounded-3xl border border-line bg-white px-6 py-5 transition hover:border-violet/40">
              <summary className="cursor-pointer pr-2 font-display text-lg font-semibold">{f.q}</summary>
              <p className="mt-3 text-muted">{f.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}