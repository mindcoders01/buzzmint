import Logo from './Logo.jsx';
import { CONTACT, SERVICES } from '../data.js';

export default function Footer() {
  return (
    <footer className="bg-ink pb-8 pt-16 text-white">
      <div className="container-x grid gap-10 md:grid-cols-3">
        <div>
          <Logo dark />
          <p className="mt-4 text-sm text-white/75">Big ideas. Bold creativity. Real impact.</p>
        </div>
        <div className="text-sm text-white/75">
          <h4 className="mb-3 text-[15px] text-white">Contact</h4>
          <p className="mb-2">Phone: <a href={`tel:${CONTACT.phone}`} className="hover:text-white">{CONTACT.phone}</a></p>
          <p className="mb-2">Web: {CONTACT.web}</p>
          <p>{CONTACT.address}</p>
        </div>
        <div className="text-sm text-white/75">
          <h4 className="mb-3 text-[15px] text-white">Services</h4>
          {SERVICES.map((s) => <p key={s.name} className="mb-2">{s.name}</p>)}
        </div>
      </div>
      <div className="container-x mt-10 border-t border-white/20 pt-6 text-[13px] text-white/60">© {new Date().getFullYear()} BuzzMint. All rights reserved.</div>
    </footer>
  );
}
