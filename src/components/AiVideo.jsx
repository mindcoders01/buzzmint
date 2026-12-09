import { AI_FORMATS } from '../data.js';
import { PlayIcon } from './Icons.jsx';
import { AI_SCENES } from './Art.jsx';
import Reveal from './Reveal.jsx';

export default function AiVideo() {
  return (
    <section className="container-x py-24">
      <Reveal>
        <span className="eyebrow">AI Video</span>
        <h2 className="mb-8 mt-2.5 text-4xl sm:text-5xl">Creative, high-quality and scalable</h2>
      </Reveal>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {AI_FORMATS.map((f, i) => {
          const Scene = AI_SCENES[i];
          return (
            <Reveal key={f} delay={i * 110}>
              <b className="text-[13px] sm:text-sm">{f}</b>
              {/* TODO: <Scene /> hata kar yahan apni video / image lagao */}
              <div className="group relative mt-2.5 aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl border-2 border-white shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_0_rgba(124,58,237,.14)] sm:rounded-3xl">
                <Scene className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="relative grid h-[52px] w-[52px] place-items-center rounded-2xl bg-violet text-white shadow-lg transition duration-300 group-hover:scale-110">
                    <span className="absolute inset-0 animate-ring rounded-2xl bg-violet" aria-hidden="true" />
                    <span className="relative"><PlayIcon /></span>
                  </span>
                </span>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}