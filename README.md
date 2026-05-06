# سحر — Sahr Luxury Beauty Store

> متجر إلكتروني فاخر متكامل للعطور والجمال | Full-stack luxury Arabic e-commerce

---

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/your-org/sahr-store
cd sahr-store
npm install
```

### 2. Environment Variables
```bash
cp .env.example .env.local
# Fill in all required values
```

### 3. Database Setup
```bash
# With Supabase or any PostgreSQL:
npx prisma migrate dev --name init
npx prisma db seed
```

### 4. Run Dev Server
```bash
npm run dev
# Open http://localhost:3000
```

---

## 🏗️ Project Structure

```
sahr/
├── prisma/
│   ├── schema.prisma          # Complete DB schema
│   └── seed.ts                # Seed with demo data
├── src/
│   ├── app/
│   │   ├── (store)/           # Customer-facing store
│   │   │   ├── page.tsx       # Homepage
│   │   │   ├── categories/    # Category pages
│   │   │   ├── products/      # Product detail pages
│   │   │   ├── cart/          # Cart page
│   │   │   ├── checkout/      # Checkout + success
│   │   │   ├── account/       # User dashboard
│   │   │   ├── track/         # Order tracking
│   │   │   ├── wishlist/      # Wishlist page
│   │   │   ├── search/        # Search results
│   │   │   ├── sale/          # Sale items
│   │   │   ├── new/           # New arrivals
│   │   │   └── bestsellers/   # Bestsellers
│   │   ├── (auth)/            # Auth pages
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── admin/             # Admin panel
│   │   │   ├── page.tsx       # Dashboard + analytics
│   │   │   ├── products/      # CRUD products
│   │   │   ├── orders/        # Order management
│   │   │   ├── customers/     # Customer list
│   │   │   ├── categories/    # Category CRUD
│   │   │   ├── coupons/       # Coupon management
│   │   │   ├── banners/       # Banner management
│   │   │   └── settings/      # Store settings
│   │   └── api/               # REST API routes
│   │       ├── auth/          # NextAuth + register
│   │       ├── products/      # Products API
│   │       ├── categories/    # Categories API
│   │       ├── orders/        # Orders + tracking
│   │       ├── coupons/       # Coupon validation
│   │       ├── banners/       # Banners API
│   │       ├── reviews/       # Product reviews
│   │       ├── user/          # Profile, addresses, notifs
│   │       └── admin/         # Admin-only endpoints
│   ├── components/
│   │   ├── ui/                # Button, Input, Modal, Drawer, Badge, Skeleton, StarRating, SectionHeader
│   │   ├── layout/            # Navbar, Footer, SearchOverlay, MobileMenu
│   │   ├── product/           # ProductCard, ProductGrid, ProductQuickView
│   │   ├── cart/              # CartDrawer
│   │   └── home/              # HeroSlider, CategoryGrid, FeaturesBar, CountdownBanner, Testimonials
│   ├── lib/
│   │   ├── prisma.ts          # DB client singleton
│   │   ├── auth.ts            # NextAuth v5 config
│   │   ├── utils.ts           # Helpers + formatters
│   │   └── validations.ts     # Zod schemas
│   ├── store/
│   │   ├── cart.store.ts      # Zustand cart (persisted)
│   │   └── wishlist.store.ts  # Zustand wishlist (persisted)
│   ├── hooks/
│   │   ├── useProducts.ts
│   │   └── useOrders.ts
│   ├── types/
│   │   └── index.ts           # All TypeScript types
│   └── middleware.ts          # Route protection
```

---

## 🔑 Default Credentials (after seed)

| Role | Email | Password |
|------|-------|----------|
| Super Admin | admin@sahr.sa | Admin@Sahr2024! |
| Customer | noura@example.com | Customer@123 |

---

## 🛒 Customer Features

- ✅ Home page with hero slider, categories, products
- ✅ Category pages with filters, sorting, pagination
- ✅ Product detail page with image gallery, variants, reviews
- ✅ Quick view modal
- ✅ Add to cart with variant selection & quantity
- ✅ Cart drawer + full cart page
- ✅ Wishlist (persisted in localStorage)
- ✅ Coupon/discount codes (SAHR20, GOLD100, NEWUSER, FREESHIP)
- ✅ Full checkout with address + payment selection
- ✅ 5 payment methods: COD, Bank Transfer, Visa/MC, Apple Pay, Google Pay
- ✅ Order confirmation page
- ✅ Order tracking by order number
- ✅ User account dashboard (orders, addresses, notifications, settings)
- ✅ Login / Register / Google OAuth
- ✅ Search overlay with real-time results
- ✅ RTL Arabic throughout
- ✅ Fully responsive mobile design

## 🔧 Admin Features

- ✅ Analytics dashboard (revenue, orders, customers, top products, charts)
- ✅ Products CRUD (add, edit, toggle active, delete)
- ✅ Order management (filter by status, update status, add tracking)
- ✅ Customer list with order counts
- ✅ Category management
- ✅ Coupon management (percentage, fixed, free shipping)
- ✅ Banner management (hero slider)
- ✅ Store settings

---

## 🌐 Deployment

### Vercel (Recommended)
```bash
vercel deploy
# Add environment variables in Vercel dashboard
```

### Docker
```bash
docker build -t sahr-store .
docker run -p 3000:3000 --env-file .env.local sahr-store
```

### Environment Required
- `DATABASE_URL` — PostgreSQL connection string (Supabase recommended)
- `AUTH_SECRET` — Random 32+ char string
- `NEXT_PUBLIC_APP_URL` — Your domain

---

## 💳 Payment Integration

Currently structured for:
- **Stripe** — Set `STRIPE_SECRET_KEY` + `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- **COD / Bank Transfer** — Works out of the box
- **Apple Pay / Google Pay** — Available through Stripe Payment Request Button

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | PostgreSQL via Prisma ORM |
| Auth | NextAuth v5 |
| State | Zustand (persisted) |
| Forms | React Hook Form + Zod |
| Fonts | Tajawal (Arabic) + Cormorant Garamond |
| Images | Next.js Image + Unsplash |

---

## 🎨 Design System

- **Colors:** Black `#0A0A0A`, Gold `#C9A84C`, Cream `#F8F4ED`
- **Direction:** RTL Arabic
- **Typography:** Tajawal (Arabic body), Cormorant Garamond (English headings)
- **Style:** Luxury minimalist inspired by Dior Beauty + Dar Al Amirat

---

*Built with ♡ for سحر — Sahr Luxury Beauty*
