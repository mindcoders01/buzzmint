import { INDUSTRIES } from '../data.js';
import Reveal from './Reveal.jsx';
import CountUp from './CountUp.jsx';
import { Avatar, AVATARS } from './Art.jsx';

export default function Network() {
  return (
    <section id="network" className="overflow-hidden bg-mint py-24">
      <div className="container-x">
        <Reveal><h2 className="mb-7 text-4xl text-mint-deep sm:text-5xl lg:text-6xl">Pan-India creator network</h2></Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          <Reveal delay={0}>
            <div className="card card-hover h-full border-0">
              <div className="font-display text-5xl font-semibold leading-none text-violet min-[400px]:text-6xl sm:text-7xl lg:text-[84px]"><CountUp end={50000} suffix="+" /></div>
              <p className="mt-2 text-muted">Creator network</p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="card card-hover h-full border-0">
              <div className="font-display text-5xl font-semibold leading-none text-[#FF5C8A] min-[400px]:text-6xl sm:text-7xl lg:text-[84px]"><CountUp end={30} suffix="+" /></div>
              <p className="mt-2 text-muted">Cities covered</p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={150} className="mt-6 flex flex-wrap items-center gap-4 rounded-[28px] bg-white/70 p-5">
          <div className="flex -space-x-3">
            {AVATARS.map((a, i) => (
              <Avatar key={i} {...a} className="h-14 w-14 rounded-full border-[3px] border-white transition duration-300 hover:z-10 hover:-translate-y-1.5 hover:scale-110" />
            ))}
            <span className="grid h-14 w-14 place-items-center rounded-full border-[3px] border-white bg-violet text-sm font-extrabold text-white">+5K</span>
          </div>
          <p className="font-semibold text-mint-deep">Nano, micro and macro creators across 30+ cities</p>
        </Reveal>
        <Reveal delay={200} className="mt-6 flex flex-wrap gap-2.5">
          {['Nano', 'Micro', 'Macro', ...INDUSTRIES].map((c) => <span key={c} className="chip transition duration-200 hover:-translate-y-0.5 hover:bg-white">{c}</span>)}
        </Reveal>
      </div>
    </section>
  );
}