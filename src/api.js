// Backend nahi hai: form data Google Apps Script web app ko jaata hai, wo Google Sheet mein row add karta hai.
// Setup: google-apps-script/Code.gs dekho aur README ke steps follow karo.
const SHEETS_URL = import.meta.env.VITE_SHEETS_URL || '';

/**
 * type: 'client' | 'influencer'
 * Error pe Error throw karta hai (err.message user-friendly, err.fieldErrors = { field: msg }).
 */
export async function submitEnquiry(type, payload) {
  if (!SHEETS_URL) {
    throw new Error('Form abhi set up nahi hai. (VITE_SHEETS_URL .env mein daalna baaki hai.)');
  }

  let res;
  try {
    // text/plain rakha hai taaki browser CORS preflight na bheje (Apps Script preflight support nahi karta).
    res = await fetch(SHEETS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ type, ...payload }),
    });
  } catch (e) {
    throw new Error('Server se connect nahi ho paaya. Internet check karke dobara try karein.');
  }

  let data = null;
  try {
    data = await res.json();
  } catch (e) {
    data = null;
  }

  if (!res.ok || !data || data.ok !== true) {
    const err = new Error(data?.message || 'Kuch galat ho gaya. Please dobara try karein.');
    err.fieldErrors = data?.errors || null;
    throw err;
  }
  return data;
}
