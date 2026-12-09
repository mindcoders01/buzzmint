// Client-side validation. Backend mein bhi same rules hain (backend/src/validate.js).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(v) { return EMAIL_RE.test(String(v || '').trim()); }
export function isValidPhone(v) {
  const digits = String(v || '').replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 12;
}

export function validateClient(f) {
  const e = {};
  if (!f.name.trim()) e.name = 'Naam likhna zaroori hai.';
  if (!f.company.trim()) e.company = 'Company / brand ka naam likhein.';
  if (!isValidEmail(f.email)) e.email = 'Sahi email address likhein.';
  if (!isValidPhone(f.phone)) e.phone = 'Sahi 10 digit phone number likhein.';
  if (!f.service) e.service = 'Ek service chunein.';
  if (!f.budget) e.budget = 'Budget range chunein.';
  if (f.message.length > 1000) e.message = 'Message 1000 characters se chhota rakhein.';
  return e;
}

export function validateInfluencer(f) {
  const e = {};
  if (!f.name.trim()) e.name = 'Naam likhna zaroori hai.';
  if (!isValidEmail(f.email)) e.email = 'Sahi email address likhein.';
  if (!isValidPhone(f.phone)) e.phone = 'Sahi 10 digit phone number likhein.';
  if (!f.city.trim()) e.city = 'Apna city likhein.';
  if (!f.handle.trim()) e.handle = 'Apna Instagram / channel handle likhein.';
  if (!f.platform) e.platform = 'Main platform chunein.';
  if (!f.size) e.size = 'Followers range chunein.';
  if (!f.niche) e.niche = 'Apna niche chunein.';
  if (!f.collab) e.collab = 'Collaboration type chunein.';
  if (f.message.length > 1000) e.message = 'Message 1000 characters se chhota rakhein.';
  return e;
}
