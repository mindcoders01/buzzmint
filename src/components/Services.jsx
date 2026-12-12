import { SERVICES, PACKAGE } from '../data.js';
import { StarIcon } from './Icons.jsx';
import Reveal from './Reveal.jsx';

/* 6 cards = 6 alag background colors (order SERVICES ke order mein). */
const CARD_BG = ['bg-sun', 'bg-mint', 'bg-pinky-soft', 'bg-sky-soft', 'bg-violet-soft', 'bg-[#FFD8BF]'];

export default function Services() {
  return (
    <section id="services" className="bg-white py-24">
      <div className="container-x">
        <Reveal>
          <span className="eyebrow">Our services</span>
          <h2 className="mb-3 mt-2.5 text-4xl sm:text-5xl lg:text-6xl">What we do for brands</h2>
          <p className="mb-10 max-w-xl text-lg text-muted">Pick one service or combine a few. Most brands start with a monthly package and add campaigns around launches.</p>
        </Reveal>

        {/* Desktop: 3 + 3 (2 row). Tablet: 2 column x 3 row. Mobile: 1 column. */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.name} delay={(i % 3) * 120}>
              <article className={`card card-hover group flex h-full flex-col gap-3.5 border-transparent ${CARD_BG[i % CARD_BG.length]}`}>
                <span className="grid h-16 w-16 place-items-center rounded-[22px] bg-white text-ink shadow-soft transition duration-300 group-hover:-rotate-6 group-hover:scale-110"><StarIcon /></span>
                <h3 className="text-2xl leading-tight">{s.name}</h3>
                <p className="text-[15px] leading-relaxed text-ink/75">{s.desc}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  {s.chips.map((c) => <span key={c} className="chip !bg-white/75 !text-ink">{c}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-5 rounded-[28px] bg-sun-soft p-7">
          <h4 className="text-base">A monthly Social Media Management package can include</h4>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
            {PACKAGE.map((p) => (
              <div key={p.l}>
                <div className="font-display text-5xl font-semibold text-violet sm:text-6xl">{p.n}</div>
                <p className="font-semibold text-ink">{p.l}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}