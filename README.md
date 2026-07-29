# MH Wear & Share — Designer Fashion Rental & Sales

A modern luxury Pakistani couture rental and ecommerce web application built with React 19, TypeScript, Vite, and Tailwind CSS.

## 🌟 Features
- **Dual Rental & Purchase Modes**: Customers can rent luxury outfits for 3, 5, or 7 days or buy them directly.
- **Closet Lending Concierge**: Users can submit their own designer dresses to earn rental revenue.
- **Interactive WhatsApp Order & Inquiry Integration**: Seamless automated pre-filled messages for instant support and reservations.
- **Category & Attribute Filtering**: Filter by Bridal, Party Wear, Formals, Size, and Price sorting.
- **Size Guide & Rental Policy Concierge**: Detailed measurements and security deposit policies.
- **Responsive Luxury Design**: Built for mobile, tablet, and desktop screens.

---

## 🚀 How to Upload to GitHub

Follow these steps to push this project to GitHub:

### 1. Initialize Git Repository
In your terminal, inside the project folder:
```bash
git init
git add .
git commit -m "Initial commit - MH Wear & Share"
```

### 2. Connect to GitHub
1. Go to [GitHub](https://github.com/new) and create a **New Repository** (e.g. `mh-wear-and-share`).
2. Do **not** initialize with README or license.
3. Link your local repository and push:
```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/mh-wear-and-share.git
git push -u origin main
```

---

## ⚡ How to Deploy on Vercel

### Option A: Import via Vercel Dashboard (Recommended)
1. Log in to [Vercel](https://vercel.com).
2. Click **"Add New..."** → **"Project"**.
3. Select your GitHub repository (`mh-wear-and-share`).
4. Framework Preset: **Vite** (Vercel will detect it automatically).
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click **Deploy**. Your app will be live in seconds with automatic SSL and continuous deployment!

### Option B: Deploy via Vercel CLI
If you prefer deploying directly from your terminal:
```bash
npx vercel
```
Follow the prompts and accept the default settings.

---

## 🛠 Local Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 📁 Directory Structure
```
├── public/                 # Static assets for Vercel deployment
├── src/
│   ├── assets/images/      # Product banners & logo assets
│   ├── components/         # Modular UI components (Header, ProductCard, Modals, etc.)
│   ├── data/               # Outfits collection & mock data
│   ├── types.ts            # TypeScript interfaces & types
│   ├── App.tsx             # Main application state & layout
│   └── main.tsx            # App entry point
├── vercel.json             # Vercel SPA routing rules
├── vite.config.ts          # Vite build configuration
└── package.json            # Dependencies & scripts
```
