export const NAV = [
  { label: 'Services', href: '#services' },
  { label: 'Network', href: '#network' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#enquiry' },
];

export const SERVICES = [
  { name: 'Social Media Management', desc: "We plan, post and manage your pages so you don't have to chase a calendar every week.", chips: ['Content Strategy', 'Monthly Planning', 'Community Management', 'Performance Tracking'], bg: 'bg-sun' },
  { name: 'UGC Video', desc: "Creator-made videos that look like a friend's recommendation, not an ad.", chips: ['Creator-Led Content', 'Natural & Engaging', 'Fast Production', 'Higher Engagement'], bg: 'bg-mint' },
  { name: 'AI Video', desc: 'Product videos, animated clips and story-led reels made with AI, in many formats and in volume.', chips: ['Faster Production', 'Versatile Formats', 'Creativity at Scale', 'Scalable Output'], bg: 'bg-pinky-soft' },
  { name: 'Paid Influencer Marketing',desc: 'Paid campaigns with verified creators on Instagram, YouTube, Facebook and LinkedIn, for launches and ongoing campaigns.', chips: ['Verified Creators', 'Brand-Safe & Compliant Content', 'Quick Turnaround', 'Monthly Performance & Insight Reports'], bg: 'bg-sky-soft' },
  { name: 'Barter Collaboration',  desc: 'Send your product, get content back. We match you with creators who fit your brand.', chips: ['Paid / Barter / Hybrid', 'Pan-India Creators'], bg: 'bg-violet-soft' },
{name:"Meme Marketing", desc:"Memes about your product, posted on popular meme pages and by creators, so people share them instead of scrolling past.", chips:["Trend-based memes","Meme page posting","Hindi, Hinglish, English"],bg:"bg-sun"}
];

export const PACKAGE = [
  { n: '5', l: 'UGC Videos' },
  { n: '5', l: 'Static Posts' },
  { n: '20', l: 'Barter Collaborations' },
  { n: '+', l: 'Social Media Management' },
];

export const AI_FORMATS = ['Product Video', 'Hyper-Realistic Video',  'Animated Video','Storytelling' ,];

export const INDUSTRIES = ['Food & Beverage', 'Travel & Hospitality', 'Beauty & Personal Care', 'Health & Wellness', 'FMCG & Lifestyle', 'Tech & Services', 'Real Estate & Retail', 'Fashion & Apparel', 'Events & Experiences'];

// Network section ke niche wale chips
export const NICHES = [
  'Food', 'Beverage', 'Travel', 'Hospitality', 'Beauty', 'Personal care', 'Health', 'Wellness', 'FMCG',
  'Lifestyle', 'Tech', 'Services', 'Real estate', 'Retail', 'Fashion', 'Apparel', 'Events', 'Experiences', '+ many more',
];

// Trusted brands. Logo lagana ho to file public/brands/ mein rakho aur logo: '/brands/flop.png' likho.
export const BRANDS = [
  { name: 'Flop', sub: 'Birgunj, Nepal', logo: '' },
  { name: 'Mindcoders', sub: 'Indore', logo: '' },
  { name: 'New Sagar Traders', sub: 'Indore', logo: '' },
  { name: 'Identiyy', sub: 'Shampoo brand', logo: '' },
];

export const STEPS = [
  { n: '01', t: 'Discover', d: 'We learn about your brand, audience and goals.' },
  { n: '02', t: 'Plan', d: 'We build the strategy, shortlist creators and set a monthly content calendar.' },
  { n: '03', t: 'Create', d: 'UGC, AI video, memes and static posts are produced quickly.' },
  { n: '04', t: 'Launch and report', d: 'Content goes live with creators, and you get a monthly performance report.' },
];

export const FAQS = [
  { q: 'How do you choose creators?', a: 'Every creator is verified and matched to your brand, category and audience.' },
  { q: 'Can I mix paid and barter?', a: 'Yes. You can run a fully paid campaign, a barter campaign, or a mix of both.' },
  { q: 'Which platforms do you cover?', a: 'Instagram, YouTube, Facebook and LinkedIn.' },
  { q: 'How fast can a campaign go live?', a: "It depends on the size of the campaign. Send us your brief and we'll give you a start date after the first call." },
  { q: 'I am a creator. How do I join?', a: "Tap \"I'm a Creator\" below and fill in the form. We'll contact you when a campaign fits your profile." },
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