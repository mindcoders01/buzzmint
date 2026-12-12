import { NICHES } from '../data.js';
import Reveal from './Reveal.jsx';
import CountUp from './CountUp.jsx';

const STATS = [
  { end: 50000, suffix: '+', label: 'Creators in our network', color: 'text-violet' },
  { end: 30, suffix: '+', label: 'Cities covered', color: 'text-[#FF5C8A]' },
  { end: 20, suffix: '+', label: 'Categories and niches', color: 'text-[#128A74]' },
];

export default function Network() {
  return (
    <section id="network" className="overflow-hidden bg-mint py-24">
      <div className="container-x">
        <Reveal><h2 className="mb-7 text-4xl text-mint-deep sm:text-5xl lg:text-6xl">Pan-India creator network</h2></Reveal>

        {/* 3 stat cards: mobile 1 column, tablet+ 3 column */}
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 130}>
              <div className="card card-hover h-full border-0 !p-6 sm:!px-8 sm:!py-7">
                <div className={`font-display text-5xl font-semibold leading-none sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl ${s.color}`}>
                  <CountUp end={s.end} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-[15px] text-muted sm:text-base">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150} className="mt-5 rounded-[28px] bg-white/60 p-6 sm:p-8">
          <p className="text-base font-medium text-mint-deep sm:text-lg">Nano, micro and macro creators in 20+ categories and niches, including:</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {NICHES.map((c) => (
              <span key={c} className="chip !bg-white !px-4 !text-mint-deep transition duration-200 hover:-translate-y-0.5 hover:shadow-soft">{c}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}