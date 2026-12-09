import { SERVICES, PACKAGE } from '../data.js';
import { StarIcon } from './Icons.jsx';
import Reveal from './Reveal.jsx';

const ICON_BG = ['bg-sun', 'bg-mint', 'bg-pinky-soft', 'bg-sky-soft', 'bg-violet-soft'];

export default function Services() {
  return (
    <section id="services" className="bg-white py-24">
      <div className="container-x">
        <Reveal>
          <span className="eyebrow">Our services</span>
          <h2 className="mb-3 mt-2.5 text-4xl sm:text-5xl lg:text-6xl">Strategy. Content. Growth.</h2>
          <p className="mb-10 max-w-xl text-lg text-muted">A complete social media solution built to grow your brand and turn attention into results.</p>
        </Reveal>

        {/* Desktop: upar 3 card, neeche 2 badi card. Tablet: 2 column. Mobile: 1 column. */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((s, i) => (
            <Reveal key={s.name} delay={(i % 3) * 120} className={`${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${i === 4 ? 'sm:col-span-2' : ''}`}>
              <article className="card card-hover group flex h-full flex-col gap-3.5">
                <span className={`grid h-16 w-16 place-items-center rounded-[22px] text-ink transition duration-300 group-hover:-rotate-6 group-hover:scale-110 ${ICON_BG[i]}`}><StarIcon /></span>
                <h3 className="text-2xl leading-tight">{s.name}</h3>
                <b className="text-violet">{s.tag}</b>
                <p className="text-[15px] leading-relaxed text-muted">{s.desc}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  {s.chips.map((c) => <span key={c} className="chip">{c}</span>)}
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