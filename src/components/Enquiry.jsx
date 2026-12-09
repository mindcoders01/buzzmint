import { useState } from 'react';
import ClientForm from './ClientForm.jsx';
import InfluencerForm from './InfluencerForm.jsx';
import Reveal from './Reveal.jsx';

const TABS = [
  { id: 'client', label: 'I’m a Brand', sub: 'Campaign chahiye' },
  { id: 'influencer', label: 'I’m a Creator', sub: 'Network join karna hai' },
];

export default function Enquiry() {
  const [tab, setTab] = useState('client');
  return (
    <section id="enquiry" className="bg-violet py-24">
      <div className="container-x">
        <Reveal className="mb-10 text-center text-white">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl">Create. Connect. Grow.</h2>
          <p className="mt-4 text-lg text-[#EADDFF]">Let’s build your next campaign together.</p>
        </Reveal>

        <Reveal delay={150} className="mx-auto max-w-[880px] rounded-[32px] bg-white p-5 shadow-pop sm:p-9">
          <div role="tablist" aria-label="Enquiry type" className="mb-8 grid grid-cols-2 gap-2 rounded-full bg-violet-soft p-1.5">
            {TABS.map((t) => (
              <button key={t.id} role="tab" type="button" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
                className={`rounded-full px-3 py-3 text-center transition ${tab === t.id ? 'bg-violet text-white shadow-soft' : 'text-ink hover:bg-white/60'}`}>
                <span className="block font-display text-base font-semibold sm:text-lg">{t.label}</span>
                <span className={`hidden text-xs sm:block ${tab === t.id ? 'text-white/80' : 'text-muted'}`}>{t.sub}</span>
              </button>
            ))}
          </div>
          <div key={tab} className="animate-fade-in">
            {tab === 'client' ? <ClientForm /> : <InfluencerForm />}
          </div>
        </Reveal>
      </div>
    </section>
  );
}