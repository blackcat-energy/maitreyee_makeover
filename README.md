# 🌸 Seema Majumdar — Beauty Parlour Website

A modern, responsive portfolio website for a makeup artist and salon owner.  
Built with **Next.js 14**, **Cloudinary** for image storage, and deployable to **Vercel** in minutes.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🎨 Premium Design | Soft pink & gold palette, Cormorant Garamond typography |
| 📱 Fully Responsive | Beautiful on mobile, tablet, and desktop |
| 🌐 Multilingual | About section with English / हिन्दी / বাংলা toggle |
| 💄 Portfolio | Separate Makeup & Hairdo sections with look albums |
| 🖼️ Lightbox | Desktop slider + mobile swipe gallery |
| 🔐 Admin Panel | Hidden `/admin` route to upload/manage looks |
| ☁️ Cloudinary Storage | No database needed — images stored on Cloudinary |
| ⚡ ISR | Pages rebuild every 60s after new uploads |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/seema-beauty.git
cd seema-beauty
npm install
```

### 2. Set up Cloudinary

1. Create a free account at [cloudinary.com](https://cloudinary.com)
2. Go to your **Dashboard** → copy Cloud Name, API Key, API Secret

### 3. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
ADMIN_PASSWORD=choose_a_strong_password
```

### 4. Run Locally

```bash
npm run dev
```

Visit → `http://localhost:3000`  
Admin → `http://localhost:3000/admin`

---

## 📸 Customisation

### Replace Placeholder Images

| File | What to change |
|---|---|
| `components/Hero.js` | Replace `.imagePlaceholder` div with `<Image src="/your-hero.jpg" ... />` |
| `components/About.js` | Replace `.photoPlaceholder` div with `<Image src="/seema.jpg" ... />` |

Put your images in the `/public` folder and reference them as `/filename.jpg`.

### Update Contact Info

In `components/Connect.js`:
- Replace `91XXXXXXXXXX` with your actual WhatsApp number (no `+`, no spaces)
- Update the address, phone display, and Instagram handle

### Change Site Name / Meta

Edit `pages/_document.js` to update `<title>`, `<meta>` description, OG tags.

---

## 🔐 Admin Panel

Go to `/admin` (hidden from navigation).

**Login** with your `ADMIN_PASSWORD` from `.env.local`.

**Upload a Look:**
1. Enter Look Name (e.g. *Sangeet Glam Look*)
2. Choose category: **Makeup** or **Hairdo**
3. Select multiple photos
4. Click **Upload Look 🌸**

Photos are stored in Cloudinary under:  
`seema-beauty/{category}/{look-slug}/{filename}`

The portfolio page automatically shows new looks within 60 seconds (ISR).

---

## 🌐 Deploy to Vercel

### Option A: Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. Add environment variables when asked.

### Option B: Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Add Environment Variables:
   - `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
   - `ADMIN_PASSWORD`
4. Click **Deploy** ✅

---

## 🗂️ Project Structure

```
seema-beauty/
├── components/
│   ├── Navbar.js / .module.css
│   ├── Hero.js / .module.css
│   ├── About.js / .module.css       ← Multilingual toggle
│   ├── Services.js / .module.css
│   ├── Portfolio.js / .module.css   ← Lightbox + tabs
│   ├── Connect.js / .module.css     ← WhatsApp form
│   └── Footer.js / .module.css
├── pages/
│   ├── index.js                     ← Main page (ISR)
│   ├── admin.js                     ← Hidden upload panel
│   ├── _app.js
│   ├── _document.js
│   └── api/
│       ├── admin-auth.js
│       ├── upload.js                ← Cloudinary upload
│       ├── delete-look.js
│       └── looks.js
├── styles/
│   ├── globals.css                  ← CSS variables, base styles
│   └── admin.module.css
├── public/                          ← Static assets
├── .env.example
├── next.config.js
├── vercel.json
└── package.json
```

---

## 🛠️ Tech Stack

- **Next.js 14** — React framework with ISR
- **Cloudinary** — Image storage & CDN (free tier: 25 GB)
- **multiparty** — Multipart form parsing for file uploads
- **react-hot-toast** — Toast notifications
- **Vercel** — Deployment (free tier works perfectly)
- **CSS Modules** — Scoped, zero-dependency styling
- **Google Fonts** — Cormorant Garamond + Jost + Noto Sans (Hindi/Bengali)

---

## 📝 Notes

- **No database required** — Cloudinary folders act as the data store
- **Demo mode** — If Cloudinary isn't configured, sample portfolio images from Unsplash are shown
- **ISR (60s)** — After uploading a look, the live site refreshes within 60 seconds
- **WhatsApp integration** — The contact form opens WhatsApp with a pre-filled message

---

Made with 🌸 for Seema Majumdar
