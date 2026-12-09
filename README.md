# BuzzMint Creator Site: Frontend only (React JSX + Tailwind CSS)

Backend nahi chahiye. Dono forms (Brand + Creator) ka data **Google Sheet** mein save hota hai
(2 alag tabs: `Client Enquiries`, `Influencer Enquiries`). Sheet ko kabhi bhi Excel mein download kar sakte ho:
**File → Download → Microsoft Excel (.xlsx)**.

```bash
npm install
cp .env.example .env     # phir VITE_SHEETS_URL bharo (neeche steps)
npm run dev              # http://localhost:5173
npm run build            # output: dist/  (kisi bhi static hosting pe daal do)
```

## Google Sheet setup (5 minute, ek baar)
1. sheets.new kholo, naam rakho "BuzzMint Enquiries".
2. **Extensions → Apps Script**. Purana code hata kar `google-apps-script/Code.gs` ka poora code paste karo. Save karo.
3. **Deploy → New deployment → type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Deploy karo, permissions allow karo (pehli baar "Advanced → Go to project" dikhega), phir **Web app URL** copy karo.
5. Is URL ko `.env` mein `VITE_SHEETS_URL=` ke aage paste karo. Production host (Netlify/Vercel/etc.) pe bhi yahi env variable daalo.
6. `npm run build` karke deploy karo.

Test: Web app URL browser mein kholo, `{"ok":true,...}` dikhna chahiye. Phir site se ek test enquiry bhejo.

Code.gs badalne ke baad: **Deploy → Manage deployments → Edit → New version** karna padta hai, warna purana code chalta rahega.

## Safety / error handling
- Frontend + Apps Script dono jagah validation (email, 10-digit phone, required fields)
- Network ya server error pe user ko clear message
- Spam: honeypot field
- Sheet mein formula injection se bachav (`=...` values escape hoti hain)
- Ek time pe ek hi write (LockService), to rows mix nahi hoti

## Kahan kya badalna hai
- Text, services, FAQ, testimonials, contact, dropdown options: `src/data.js`
- Colors / fonts: `tailwind.config.js`
- Video placeholders: `src/components/Hero.jsx`, `AiVideo.jsx`
- Form fields: `src/components/ClientForm.jsx`, `InfluencerForm.jsx`, `src/validation.js` aur `google-apps-script/Code.gs`
