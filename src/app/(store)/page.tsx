import { prisma } from '@/lib/prisma'
import HeroSlider from '@/components/home/HeroSlider'
import CategoryGrid from '@/components/home/CategoryGrid'
import FeaturesBar from '@/components/home/FeaturesBar'
import CountdownBanner from '@/components/home/CountdownBanner'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import ProductGrid from '@/components/product/ProductGrid'
import SectionHeader from '@/components/ui/SectionHeader'
import Link from 'next/link'
import type { Product } from '@/types'

export const revalidate = 300

async function getHomeData() {
  const [banners, categories, featured, newProducts, bestsellers] = await Promise.all([
    prisma.banner.findMany({ where: { isActive: true, placement: 'HERO' }, orderBy: { sortOrder: 'asc' } }),
    prisma.category.findMany({
      where: { isActive: true, isFeatured: true, parentId: null },
      include: { _count: { select: { products: { where: { isActive: true } } } } },
      orderBy: { sortOrder: 'asc' },
      take: 6,
    }),
    prisma.product.findMany({
      where: { isActive: true, isFeatured: true },
      include: {
        category: true,
        images: { orderBy: { sortOrder: 'asc' } },
        variants: { orderBy: { sortOrder: 'asc' } },
        _count: { select: { reviews: true, orderItems: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 8,
    }),
    prisma.product.findMany({
      where: { isActive: true, isNew: true },
      include: { category: true, images: { orderBy: { sortOrder: 'asc' } }, variants: { orderBy: { sortOrder: 'asc' } }, _count: { select: { reviews: true, orderItems: true } } },
      orderBy: { createdAt: 'desc' },
      take: 4,
    }),
    prisma.product.findMany({
      where: { isActive: true, isBestseller: true },
      include: { category: true, images: { orderBy: { sortOrder: 'asc' } }, variants: { orderBy: { sortOrder: 'asc' } }, _count: { select: { reviews: true, orderItems: true } } },
      orderBy: { orderItems: { _count: 'desc' } },
      take: 4,
    }),
  ])
  return { banners, categories, featured, newProducts, bestsellers }
}

function formatProducts(products: Awaited<ReturnType<typeof prisma.product.findMany>>): Product[] {
  return products.map(p => ({
    ...p,
    price: parseFloat(String(p.price)),
    comparePrice: p.comparePrice ? parseFloat(String(p.comparePrice)) : null,
    costPrice: p.costPrice ? parseFloat(String(p.costPrice)) : null,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
    variants: p.variants.map(v => ({ ...v, price: v.price ? parseFloat(String(v.price)) : null })),
  })) as Product[]
}

export default async function HomePage() {
  const { banners, categories, featured, newProducts, bestsellers } = await getHomeData()
  const formattedFeatured = formatProducts(featured)
  const formattedNew = formatProducts(newProducts)
  const formattedBestsellers = formatProducts(bestsellers)

  const formattedBanners = banners.map(b => ({ ...b, createdAt: b.createdAt.toISOString(), updatedAt: b.updatedAt.toISOString() }))
  const formattedCats = categories.map(c => ({
    ...c,
    createdAt: c.createdAt.toISOString(),
    updatedAt: c.updatedAt.toISOString(),
    _count: { products: c._count.products },
  }))

  return (
    <>
      {/* Hero */}
      <HeroSlider banners={formattedBanners} />

      {/* Features */}
      <FeaturesBar />

      {/* Categories */}
      <section className="py-20 md:py-28 bg-dark">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <SectionHeader label="SHOP BY CATEGORY" title="تسوقي بالفئات" titleAr="" description="اكتشفي مجموعاتنا المختارة بعناية من أرقى المنتجات" />
        </div>
        <CategoryGrid categories={formattedCats} />
      </section>

      {/* Featured */}
      <section className="py-20 md:py-28 bg-dark-100">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex items-end justify-between mb-12">
            <SectionHeader label="BESTSELLERS" title="الأكثر مبيعاً" center={false} className="mb-0" />
            <Link href="/bestsellers" className="text-xs tracking-widest text-gold border-b border-gold/40 pb-0.5 hover:border-gold transition-colors hidden md:block">
              عرض الكل
            </Link>
          </div>
          <ProductGrid products={formattedFeatured} cols={4} />
        </div>
      </section>

      {/* Countdown */}
      <CountdownBanner />

      {/* New Arrivals */}
      <section className="py-20 md:py-28 bg-dark">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex items-end justify-between mb-12">
            <SectionHeader label="NEW ARRIVALS" title="وصل حديثاً" center={false} className="mb-0" />
            <Link href="/new" className="text-xs tracking-widest text-gold border-b border-gold/40 pb-0.5 hover:border-gold transition-colors hidden md:block">
              عرض الكل
            </Link>
          </div>
          <ProductGrid products={formattedNew} cols={4} />
        </div>
      </section>

      {/* Bestsellers strip */}
      {formattedBestsellers.length > 0 && (
        <section className="py-20 md:py-28 bg-dark-100">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <SectionHeader label="TOP PICKS" title="مختارات سحر" description="المنتجات الأكثر طلباً من عملائنا المميزين" />
            <ProductGrid products={formattedBestsellers} cols={4} />
          </div>
        </section>
      )}

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Newsletter */}
      <section className="py-20 bg-dark text-center border-t border-gold/10">
        <div className="max-w-xl mx-auto px-6">
          <p className="text-[11px] tracking-[6px] text-gold mb-3">NEWSLETTER</p>
          <h2 className="font-serif text-3xl italic text-white mb-2">اشتركي معنا</h2>
          <p className="text-sm text-white/40 mb-8">احصلي على أحدث العروض والإصدارات مباشرةً إلى بريدك</p>
          <form onSubmit={(e) => e.preventDefault()} className="flex border border-gold/30">
            <input type="email" placeholder="بريدك الإلكتروني" className="flex-1 bg-transparent px-5 py-4 text-sm text-white placeholder-white/30 outline-none" />
            <button className="px-6 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors shrink-0">اشتركي</button>
          </form>
        </div>
      </section>
    </>
  )
}
