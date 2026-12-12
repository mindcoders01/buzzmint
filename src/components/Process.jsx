import { useState } from 'react';
import { BRANDS, STEPS } from '../data.js';
import Reveal from './Reveal.jsx';

function BrandCard({ brand }) {
  const [failed, setFailed] = useState(false);
  const showLogo = brand.logo && !failed;
  return (
    <div className="card card-hover flex h-full min-h-[104px] flex-col justify-center !px-7 !py-6">
      {showLogo ? (
        <img src={encodeURI(brand.logo)} alt={brand.name} loading="lazy" className="max-h-12 w-auto self-start object-contain" onError={() => setFailed(true)} />
      ) : (
        <h3 className="text-xl sm:text-2xl">{brand.name}</h3>
      )}
      <p className="mt-1 text-sm text-muted">{brand.sub}</p>
    </div>
  );
}

export default function Process() {
  return (
    <section id="process" className="container-x py-24">
      {/* Trusted brands */}
      <div id="brands" className="mb-20">
        <Reveal>
          <span className="eyebrow">Trusted brands</span>
          <h2 className="mb-8 mt-2.5 text-4xl sm:text-5xl">Brands that work with us</h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {BRANDS.map((b, i) => (
            <Reveal key={b.name} delay={(i % 2) * 120}>
              <BrandCard brand={b} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* How we work */}
      <Reveal>
        <span className="eyebrow">How we work</span>
        <h2 className="mb-8 mt-2.5 text-4xl sm:text-5xl">Four steps, start to finish</h2>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 120}>
            <div className="card card-hover group h-full">
              <span className="block font-display text-3xl font-semibold text-violet transition duration-300 group-hover:origin-left group-hover:scale-110">{s.n}</span>
              <h3 className="mb-2.5 mt-3 text-xl sm:text-2xl">{s.t}</h3>
              <p className="leading-relaxed text-muted">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}