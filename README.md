# WebCraft Studio — Deployment Guide

## 📁 Project Structure

```
webcraft/
├── app/
│   ├── globals.css          ← All global styles
│   ├── layout.tsx           ← Root layout + SEO metadata
│   └── page.tsx             ← Main page
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Stats.tsx
│   ├── Services.tsx
│   ├── WhyUs.tsx
│   ├── Portfolio.tsx
│   ├── Reviews.tsx
│   ├── Pricing.tsx
│   ├── Process.tsx
│   ├── Instagram.tsx        ← Add your Instagram handle here
│   ├── FAQ.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── WhatsAppButton.tsx
│   ├── LoadingScreen.tsx
│   └── ScrollToTop.tsx
├── public/                  ← Put your favicon.ico here
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── tsconfig.json
```

---

## ✏️ Things to Customize Before Launch

1. **Instagram handle** — Search for `@youragency` in:
   - `components/Instagram.tsx`
   - `components/Contact.tsx`
   - `components/Footer.tsx`
   Replace all with your real handle.

2. **Logo/Brand name** — Edit `WebCraft Studio` in `Navbar.tsx` and `Footer.tsx`

3. **Domain in metadata** — Edit `app/layout.tsx` → change `webcraftstudio.com`

4. **Contact form** — In `Contact.tsx`, replace the simulated submit with a real endpoint
   (Formspree, EmailJS, or a custom API route)

5. **Add favicon** — Put your `favicon.ico` in the `/public/` folder

---

## 📱 STEP-BY-STEP: Upload to GitHub (Mobile)

### Option A — GitHub Website (easiest on mobile)

1. Go to **github.com** → Sign in → Click **"+"** → **"New repository"**
2. Name it `webcraft-studio` → Set to **Public** → Click **"Create repository"**
3. On your phone, use the **GitHub app** or upload files via the web:
   - On the repo page, click **"uploading an existing file"**
   - You'll need to upload files one by one, or zip and use a tool

### Option B — Using GitHub Desktop (easiest overall)

1. Download **GitHub Desktop** on your computer
2. Sign in → File → New Repository → Choose the `webcraft` folder
3. Commit all files → Push to GitHub

### Option C — Git command line (fastest if you have it)

```bash
cd webcraft
git init
git add .
git commit -m "Initial commit — WebCraft Studio"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/webcraft-studio.git
git push -u origin main
```

---

## 🚀 Deploy on Vercel (Mobile Steps)

1. Go to **vercel.com** → Sign up with GitHub
2. Click **"New Project"**
3. Click **"Import"** next to your `webcraft-studio` repo
4. Vercel auto-detects Next.js — leave all settings as-is
5. Click **"Deploy"**
6. Wait ~2 minutes → Your site is LIVE!

### Your free Vercel domain

Vercel gives you: `webcraft-studio.vercel.app` (free, instant)

To connect a custom domain:
1. In Vercel dashboard → Your project → **Settings → Domains**
2. Click **"Add"** → Type your domain
3. Follow DNS instructions from your domain registrar

---

## 🌐 Free Domain Options

- **Vercel** gives you a free `.vercel.app` subdomain
- **Freenom** — Free `.tk`, `.ml`, `.ga` domains (go to freenom.com)
- **GitHub Student Pack** — Free `.me` domain if you're a student

---

## ✅ Pre-Launch Checklist

- [ ] Replace `@youragency` with real Instagram handle (3 files)
- [ ] Add your `favicon.ico` to `/public/`
- [ ] Update brand name if not "WebCraft Studio"
- [ ] Test on mobile phone before sharing
- [ ] Test WhatsApp button opens correctly
- [ ] Test contact form submission
- [ ] Update domain in `app/layout.tsx` metadata
- [ ] Set up real contact form (Formspree is free)

---

## 📧 Free Contact Form (Formspree)

1. Go to **formspree.io** → Create free account
2. Create a new form → Get your endpoint URL
3. In `components/Contact.tsx`, replace the simulated submit:

```typescript
// Replace this line:
await new Promise(r => setTimeout(r, 1500))

// With this:
const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
})
if (!res.ok) throw new Error('Failed')
```

---

## ⚙️ Environment Variables

No environment variables needed for basic deployment.

If you add Formspree or other APIs later, add them in:
Vercel Dashboard → Project → Settings → Environment Variables

---

Built with Next.js 14, Tailwind CSS, Framer Motion
