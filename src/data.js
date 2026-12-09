export const NAV = [
  { label: 'Services', href: '#services' },
  { label: 'Network', href: '#network' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#enquiry' },
];

export const SERVICES = [
  { name: 'Social Media Management', tag: 'Strategy. Content. Growth.', desc: 'A complete social media solution built to grow your brand and turn attention into results.', chips: ['Content Strategy', 'Monthly Planning', 'Community Management', 'Performance Tracking'], bg: 'bg-sun' },
  { name: 'UGC Video', tag: 'Authentic. Relatable. Impactful.', desc: 'High-quality, creator-led videos that feel real and drive results.', chips: ['Creator-Led Content', 'Natural & Engaging', 'Fast Production', 'Higher Engagement'], bg: 'bg-mint' },
  { name: 'AI Video', tag: 'Creative, high-quality and scalable.', desc: 'High-quality, creative and scalable video content powered by AI.', chips: ['Faster Production', 'Versatile Formats', 'Creativity at Scale', 'Scalable Output'], bg: 'bg-pinky-soft' },
  { name: 'Paid Influencer Marketing', tag: 'Creators who move your audience.', desc: 'Paid campaigns with verified creators across Instagram, YouTube, Facebook and LinkedIn, scalable for campaigns and launches.', chips: ['Verified Creators', 'Brand-Safe & Compliant Content', 'Quick Turnaround', 'Monthly Performance & Insight Reports'], bg: 'bg-sky-soft' },
  { name: 'Barter Collaboration', tag: 'Reach more creators, together.', desc: 'Product-for-content collaborations with creators who match your brand.', chips: ['Flexible Collaboration Models', 'Paid / Barter / Hybrid', 'Scalable for Campaigns & Launches', 'Pan-India Creators'], bg: 'bg-violet-soft' },
];

export const PACKAGE = [
  { n: '5', l: 'UGC Videos' },
  { n: '5', l: 'Static Posts' },
  { n: '20', l: 'Barter Collaborations' },
  { n: '+', l: 'Social Media Management' },
];

export const AI_FORMATS = ['Product Video', 'Hyper-Realistic Video', 'Animated Video', 'Storytelling'];

export const INDUSTRIES = ['Food & Beverage', 'Travel & Hospitality', 'Beauty & Personal Care', 'Health & Wellness', 'FMCG & Lifestyle', 'Tech & Services', 'Real Estate & Retail', 'Fashion & Apparel', 'Events & Experiences'];

export const STEPS = [
  { n: '01', t: 'Discover', d: 'We learn your brand, audience and goals.' },
  { n: '02', t: 'Plan', d: 'Strategy, creator shortlist and a monthly content calendar.' },
  { n: '03', t: 'Create', d: 'UGC, AI video and static content, produced fast.' },
  { n: '04', t: 'Launch & Report', d: 'Go live with creators and get monthly performance and insight reports.' },
];

export const FAQS = [
  { q: 'How do you choose creators?', a: 'Every creator is verified and matched to your brand, category and audience.' },
  { q: 'Can I mix paid and barter?', a: 'Yes. Paid, barter or hybrid collaboration models, based on your goal and budget.' },
  { q: 'Which platforms do you cover?', a: 'Instagram, YouTube, Facebook and LinkedIn.' },
  { q: 'How fast can a campaign go live?', a: 'Quick turnaround. Timelines are shared in your campaign plan.' },
  { q: 'I am a creator. How do I join?', a: 'Fill the "I’m a Creator" form below. Our team reviews every profile and gets in touch.' },
];

// TODO: asli client testimonials aane par yahan replace karo.
export const TESTIMONIALS = [
  { quote: '[Add client testimonial here. One or two lines about the campaign result.]', name: '[Client name]', brand: '[Brand, City]' },
  { quote: '[Add client testimonial here. One or two lines about the campaign result.]', name: '[Client name]', brand: '[Brand, City]' },
  { quote: '[Add client testimonial here. One or two lines about the campaign result.]', name: '[Client name]', brand: '[Brand, City]' },
];

export const CONTACT = {
  phone: '7389640233',
  web: '[Add website]',
  address: '206, Pearl Business Park, Bhanwar Kuwa, Indore 452014',
};

// ---- Form options (frontend + backend dono mein same rakho) ----
export const SERVICE_OPTIONS = SERVICES.map((s) => s.name);
export const BUDGET_OPTIONS = ['Below ₹25,000', '₹25,000 – ₹50,000', '₹50,000 – ₹1,00,000', '₹1,00,000 – ₹5,00,000', 'Above ₹5,00,000', 'Not sure yet'];
export const CREATOR_SIZES = ['Nano (1K – 10K)', 'Micro (10K – 100K)', 'Macro (100K+)'];
export const PLATFORMS = ['Instagram', 'YouTube', 'Facebook', 'LinkedIn'];
export const COLLAB_TYPES = ['Paid', 'Barter', 'Hybrid (Paid + Barter)'];
