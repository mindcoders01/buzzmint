import { useState } from 'react';
import Logo from './Logo.jsx';
import { MenuIcon } from './Icons.jsx';
import { NAV } from '../data.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-20 animate-slide-down">
      <div className="container-x flex items-center justify-between py-5">
        <Logo />
        <nav aria-label="Main" className="hidden gap-8 text-[15px] font-semibold text-muted md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="relative transition hover:text-violet after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-violet after:transition-all after:duration-300 hover:after:w-full">{n.label}</a>
          ))}
        </nav>
        <a href="#enquiry" className="btn-primary hidden md:inline-flex">Say hello</a>
        <button type="button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="grid h-11 w-11 place-items-center rounded-full md:hidden">
          <MenuIcon open={open} />
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="container-x grid animate-fade-in gap-1 pb-4 md:hidden">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 font-semibold hover:bg-violet-soft">{n.label}</a>
          ))}
          <a href="#enquiry" onClick={() => setOpen(false)} className="btn-primary mt-2">Say hello</a>
        </nav>
      )}
    </header>
  );
}