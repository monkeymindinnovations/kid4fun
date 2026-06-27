# 🎮 Gurtoy - E-Commerce Website
A production-ready, high-performance e-commerce platform built with Next.js, TypeScript, Tailwind CSS, and Supabase for selling toys and kids' products.

## ✨ Features

### Homepage
- ⚡ **Lightning-fast performance** with Next.js ISR (Incremental Static Regeneration)
- 🎨 **Kids-friendly UI/UX** with colorful, engaging design
- 📱 **Fully responsive** - optimized for mobile, tablet, and desktop
- 🎬 **Smooth animations** powered by Framer Motion
- 🔄 **Auto-rotating** top bar announcements
- 📸 **Dynamic banner carousel** with smooth transitions
- 🎯 **3D category cards** with hover effects
- ⭐ **Product sections**: Top Picks, New Arrivals, Electric Toys
- 💳 **Sticky header** with search, cart, and user authentication
- 📊 **Core Web Vitals optimized** for best SEO performance

### Technical Features
- 🚀 **Next.js 14** with Pages Router
- 📘 **TypeScript** for type safety
- 🎨 **Tailwind CSS** for styling
- 🗄️ **Supabase** for database, authentication, and storage
- 🛒 **Zustand** for state management (cart)
- 🎭 **Framer Motion** for animations
- 📦 **Image optimization** with Next.js Image
- 🔐 **RLS policies** for security
- 🔄 **ISR** for dynamic content with caching

## 🏗️ Project Structure

```
main_website/
├── components/           # React components
│   ├── TopBar.tsx       # Announcement bar
│   ├── Header.tsx       # Main navigation
│   ├── BannerSection.tsx # Hero carousel
│   ├── CategoriesSection.tsx # Category grid
│   ├── ProductCard.tsx   # Product display card
│   ├── ProductSection.tsx # Product grid section
│   ├── WhyChooseUsSection.tsx # Features section
│   └── Footer.tsx        # Footer
├── pages/                # Next.js pages
│   ├── _app.tsx         # App wrapper
│   ├── _document.tsx    # HTML document
│   └── index.tsx        # Homepage
├── lib/                  # Utilities
│   ├── supabase.ts      # Supabase client
│   ├── api.ts           # API functions
│   └── cart-store.ts    # Cart state management
├── types/                # TypeScript types
│   └── database.ts      # Database types
├── styles/               # Global styles
│   └── globals.css      # Tailwind + custom CSS
└── public/               # Static assets
    └── logo.png          # Site logo
```

## 📋 Prerequisites

Before you begin, ensure you have:
- **Node.js** 18+ installed
- **npm** or **yarn** package manager
- **Supabase account** (free tier is fine)
- Basic knowledge of Next.js and React

## 🚀 Installation & Setup

### Step 1: Install Dependencies

```powershell
cd main_website
npm install
```

### Step 2: Setup Supabase

#### 2.1 Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in project details
4. Note your **Project URL** and **Anon Key**

#### 2.2 Run Database Schema
1. Go to Supabase Dashboard → SQL Editor
2. Copy content from `database.sql` (in root folder)
3. Paste and click "Run"
4. Wait for completion ✅

#### 2.3 Setup Storage Buckets
1. Follow instructions in `supabase_bucket_setup.txt`
2. Create all required buckets
3. Run SQL from `supabase_bucket_rls.sql` for security policies

#### 2.4 Upload Initial Assets
1. Go to Storage → `category-images`
2. Upload all images from `../Categories_images/`
3. Go to Storage → `banners`
4. Upload images from `../banner_images/`
5. Upload `../GURTOY-logo.png` to `banners/branding/`

### Step 3: Configure Environment Variables

Create `.env.local` file in `main_website/` folder:

```env
# Copy from .env.example and fill in your values
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Gurtoy
NEXT_PUBLIC_CONTACT_PHONE=9041866698
NEXT_PUBLIC_CONTACT_EMAIL=thegurtoy@gmail.com

NEXT_REVALIDATE_SECRET=your-random-secret-key-here
```

### Step 4: Update Next.js Configuration

Edit `next.config.js` and replace with your Supabase domain:

```javascript
images: {
  domains: ['your-project-ref.supabase.co'],
}
```

### Step 5: Add Logo to Public Folder

```powershell
# Copy logo from root to public folder
Copy-Item ..\GURTOY-logo.png .\public\logo.png
```

### Step 6: Run Development Server

```powershell
npm run dev
```

Visit **http://localhost:3000** 🎉

## 📊 Adding Sample Data

### Add Categories via Supabase Dashboard

1. Go to Supabase → Table Editor → `categories`
2. Click "Insert" → "Insert row"
3. Add categories matching your `Categories_images` folder

**Example:**
```sql
INSERT INTO categories (name, slug, image_url, is_active, display_order) VALUES
('Electric Bikes', 'electric-bikes', '/category-images/Electric Bikes.png', true, 1),
('Dolls', 'dolls', '/category-images/Dolls.png', true, 2),
-- Add more...
```

### Add Products

```sql
INSERT INTO products (
  title, slug, sku, price, compare_at_price, stock, 
  is_featured, is_top_pick, is_new_arrival, is_electric,
  images, description, status, age_from, age_to
) VALUES (
  'Electric Ride-On Car', 
  'electric-ride-on-car', 
  'ERC-001', 
  4999, 
  6999, 
  10,
  true, 
  true, 
  true, 
  true,
  '["https://your-project.supabase.co/storage/v1/object/public/product-images/products/erc-001/main.jpg"]',
  'Amazing electric car for kids with remote control',
  'published',
  3,
  8
);
```

### Add to Product Categories Junction Table

```sql
INSERT INTO product_categories (product_id, category_id, is_primary)
SELECT 
  p.id, 
  c.id, 
  true
FROM products p, categories c
WHERE p.slug = 'electric-ride-on-car' 
  AND c.slug = 'electric-bikes';
```

### Add Banners

```sql
INSERT INTO banners (title, subtitle, image_url, link_url, link_text, is_visible, priority) VALUES
('Summer Sale 2024', 'Up to 50% off on all electric toys!', 'https://your-project.supabase.co/storage/v1/object/public/banners/banner-1.jpg', '/electric-toys', 'Shop Now', true, 10);
```

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to change brand colors:

```typescript
colors: {
  primary: { /* your primary color shades */ },
  secondary: { /* your secondary color shades */ },
  accent: { /* your accent color shades */ },
}
```

### Fonts

Edit `pages/_app.tsx` to change fonts:

```typescript
import { YourFont } from 'next/font/google'
```

### Top Bar Messages

Edit `components/TopBar.tsx`:

```typescript
const topBarMessages = [
  'Your custom message 1',
  'Your custom message 2',
]
```

### Contact Information

Edit `Footer.tsx` for contact details.

## 🔧 Development Commands

```powershell
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Type check
npm run type-check

# Linting
npm run lint
```

## 📦 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Add environment variables
6. Click "Deploy"

### Environment Variables on Vercel

Add these in Vercel Dashboard → Settings → Environment Variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_REVALIDATE_SECRET`
- All other variables from `.env.example`

## 🔐 Security Checklist

✅ RLS policies enabled on all Supabase tables
✅ Service role key used only server-side
✅ Input validation on all forms
✅ HTTPS enforced in production
✅ Environment variables secured
✅ Storage buckets properly configured
✅ CORS properly configured

## 🎯 Performance Optimization

- ✅ ISR with 30-minute revalidation
- ✅ Image optimization with Next.js Image
- ✅ Lazy loading for off-screen images
- ✅ Code splitting
- ✅ Font optimization with next/font
- ✅ Minimal JavaScript bundle
- ✅ CDN caching via Vercel

## 📱 Features to Add (Future)

- [ ] User authentication (login/signup)
- [ ] Product search with filters
- [ ] Shopping cart persistence
- [ ] Checkout flow
- [ ] Payment integration (Razorpay)
- [ ] Order tracking
- [ ] User dashboard
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Admin panel integration

## 🐛 Troubleshooting

### Images not loading
- Check Supabase storage bucket is public
- Verify image URLs are correct
- Add Supabase domain to `next.config.js`

### TypeScript errors
- Run `npm install`
- Check `tsconfig.json` is correct
- Restart VS Code

### Build errors
- Clear `.next` folder: `Remove-Item -Recurse -Force .next`
- Reinstall dependencies: `Remove-Item -Recurse -Force node_modules; npm install`

## 📞 Support

For issues or questions:
- Email: thegurtoy@gmail.com
- Phone: 9041866698

## 📄 License

This project is proprietary and confidential.

---

Built with ❤️ using Next.js, TypeScript, and Supabase
