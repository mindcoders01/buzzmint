const ITEMS = ['UGC Video', 'AI Video', 'Paid Influencer Marketing', 'Barter Collaboration', 'Social Media Management', 'Pan-India Creators'];

export default function Marquee() {
  // Do baar repeat taaki -50% pe seamless loop bane.
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="group overflow-hidden border-y-[3px] border-ink bg-ink py-4 text-sun" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-xl font-semibold group-hover:[animation-play-state:paused] sm:text-2xl">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex items-center gap-10">{t}<span className="text-pinky">✦</span></span>
        ))}
      </div>
    </div>
  );
}