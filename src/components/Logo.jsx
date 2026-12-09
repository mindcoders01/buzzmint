export default function Logo({ dark = false }) {
  return (
    <a href="#top" aria-label="BuzzMint home" className={`inline-flex items-center gap-2.5 font-display text-[22px] tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>
      <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill="#7C3AED" />
        <path d="M13 9v18M13 9h7.5a4.5 4.5 0 010 9H13m0 0h8.5a4.5 4.5 0 010 9H13" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span><b className="font-bold">Buzz</b><span className="font-medium">Mint</span></span>
    </a>
  );
}
