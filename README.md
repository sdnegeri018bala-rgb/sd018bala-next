
# SD NEGERI 018 BALA — Website Starter (Next.js + Tailwind)

Theme: biru langit + krem pastel  
Hero background: provided photo (latar.jpg)  
Assets included: tutwuri.jpg, nmsekolah.png, latar.jpg

## What's included
- Next.js pages (index)
- TailwindCSS setup files (postcss & tailwind config)
- Components: Header, Hero, NewsGrid, Events, ContactForm, Admin demo
- API examples:
  - /api/contact: example using Nodemailer (needs SMTP env vars)
  - /api/attendance: simple example to store attendance in-memory (for demo)

## How to run locally
1. Install dependencies:
   ```bash
   cd sd018bala-next
   npm install
   ```
2. Run dev server:
   ```bash
   npm run dev
   ```
3. Open http://localhost:3000

## Environment variables (for contact email)
Create a `.env.local` file in project root with:
```
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=you@example.com
SMTP_PASS=yourpassword
CONTACT_TO=sdnegeri018@gmail.com
```

## Deploy
- Push to GitHub and connect to Vercel.
- Add the same env vars in Vercel dashboard.

## Notes
- This scaffold uses localStorage for admin & attendance demo.
- For production, replace localStorage with a real DB (Supabase/Firebase) and secure admin routes with authentication.

