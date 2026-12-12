import { useState } from 'react';
import { AI_FORMATS } from '../data.js';
import { AI_SCENES } from './Art.jsx';
import Reveal from './Reveal.jsx';

/* Har tile ki video (AI_FORMATS ke order mein). Files: public/video/ folder mein.
   Video badalni ho to bas yahan file ka naam badlo. */
const VIDEOS = [
  '/video/Product Shot.mp4',      // Product Video
  '/video/Application Shot.mp4',     // Hyper-Realistic Video
  '/video/Animated.mp4',          // Animated Video
  '/video/storytelling.mp4',   // Storytelling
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

/* Meme Marketing: apne meme images yahan daalo (public/memes/ folder mein rakh ke path likho).
   Jab tak src khali hai, "Sample meme" wala dashed box dikhta hai. */
const MEMES = [
  { src: '', alt: 'Meme marketing sample 1' },
  { src: '', alt: 'Meme marketing sample 2' },
  { src: '', alt: 'Meme marketing sample 3' },
];

const MEME_POINTS = [
  'Trend-based and evergreen meme ideas',
  'Posted on Instagram and Facebook meme pages',
  'Made in Hindi, Hinglish or English',
  'Reported by shares and saves, not just views',
];

function MemeBox({ meme, n }) {
  const [failed, setFailed] = useState(false);
  const hasImage = meme.src && !failed;
  return (
    <div className="grid aspect-[4/5] place-items-center overflow-hidden rounded-2xl border-[1.5px] border-dashed border-white/40 bg-white/10 p-2 text-center text-[11px] font-semibold leading-snug text-white/70 transition duration-300 hover:-translate-y-1.5 sm:text-sm">
      {hasImage ? (
        <img src={encodeURI(meme.src)} alt={meme.alt} loading="lazy" className="h-full w-full rounded-xl object-cover" onError={() => setFailed(true)} />
      ) : (
        <span>Sample meme {n}<br /><span className="text-white/50">(add your real work)</span></span>
      )}
    </div>
  );
}

function MemeMarketing() {
  return (
    <div className="mb-20">
      <Reveal>
        <span className="eyebrow">Meme Marketing</span>
        <div className="mt-3 rounded-[28px] bg-ink p-6 text-white sm:rounded-[36px] sm:p-10">
          <h2 className="max-w-2xl text-3xl leading-tight text-sun sm:text-5xl">Your brand, in the language of the feed.</h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-white/80 sm:text-base">
            We build memes around trending formats, local humour and your product, then get them posted through meme pages and creators. A good meme gets shared, saved and tagged to a friend. That is reach you don&apos;t pay for twice.
          </p>
          <ul className="mt-5 grid gap-2 text-[15px] sm:grid-cols-2">
            {MEME_POINTS.map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <span className="mt-2 h-2 w-2 flex-none rounded-full bg-sun" aria-hidden="true" />
                <span className="text-white/90">{t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-5">
            {MEMES.map((m, i) => <MemeBox key={i} meme={m} n={i + 1} />)}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

export default function AiVideo() {
  return (
    <section className="container-x py-24">
      <MemeMarketing />
      <Reveal>
        <span className="eyebrow">AI Video</span>
        <h2 className="mb-8 mt-2.5 text-4xl sm:text-5xl">Videos made fast, at any volume</h2>
        <p className='pb-4 font-semibold text-lg'>Each tile below becomes a short autoplay loop on the live site.</p>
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