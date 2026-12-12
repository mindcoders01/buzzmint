import { CONTACT, SERVICES } from '../data.js';

export default function Footer() {
  const phoneDigits = String(CONTACT.phone).replace(/\D/g, '').slice(-10);
  return (
    <footer className="bg-cream pb-10 pt-16 text-muted">
      <div className="container-x grid gap-10 md:grid-cols-3">
        <div>
          <h4 className="mb-3 text-lg text-ink">BuzzMint</h4>
          <p className="leading-relaxed">Big ideas. Bold creativity. Real impact.</p>
        </div>
        <div>
          <h4 className="mb-3 text-lg text-ink">Contact</h4>
          <p className="leading-relaxed">
            Phone: <a href={`tel:+91${phoneDigits}`} className="transition hover:text-violet">+91 {phoneDigits}</a>
            <br />
            {CONTACT.address}
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-lg text-ink">Services</h4>
          <p className="leading-relaxed">{SERVICES.map((s) => s.name).join(', ')}</p>
        </div>
      </div>
      <div className="container-x mt-10 border-t border-line pt-6 text-[13px]">© {new Date().getFullYear()} BuzzMint. All rights reserved.</div>
    </footer>
  );
}