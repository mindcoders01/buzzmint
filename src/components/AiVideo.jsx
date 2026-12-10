import { useState } from 'react';
import { AI_FORMATS } from '../data.js';
import { AI_SCENES } from './Art.jsx';
import Reveal from './Reveal.jsx';

/* Har tile ki video (AI_FORMATS ke order mein). Files: public/video/ folder mein.
   Video badalni ho to bas yahan file ka naam badlo. */
const VIDEOS = [
  '/video/Product Shot.mp4',      // Product Video
  '/video/Header video.mp4',      // Hyper-Realistic Video
  '/video/Animated.mp4',          // Animated Video
  '/video/Application Shot.mp4',  // Storytelling
].map((p) => encodeURI(p));

/* Video load na ho (file missing / format issue) to dummy illustration dikhti rehti hai. */
function Tile({ Scene, src, label }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="group relative mt-2.5 aspect-[4/5] overflow-hidden rounded-2xl border-2 border-white bg-ink shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_0_rgba(124,58,237,.14)] sm:rounded-3xl">
      <Scene className="absolute inset-0 h-full w-full" />
      {!failed && (
        <video
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label={label}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function AiVideo() {
  return (
    <section className="container-x py-24">
      <Reveal>
        <span className="eyebrow">AI Video</span>
        <h2 className="mb-8 mt-2.5 text-4xl sm:text-5xl">Creative, high-quality and scalable</h2>
      </Reveal>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {AI_FORMATS.map((f, i) => (
          <Reveal key={f} delay={i * 110}>
            <b className="text-[13px] sm:text-sm">{f}</b>
            <Tile Scene={AI_SCENES[i]} src={VIDEOS[i]} label={`${f} preview`} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}