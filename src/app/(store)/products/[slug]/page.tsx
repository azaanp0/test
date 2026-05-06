import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import ProductDetailClient from './ProductDetailClient'
import ProductGrid from '@/components/product/ProductGrid'
import SectionHeader from '@/components/ui/SectionHeader'
import { formatPrice, calculateDiscount } from '@/lib/utils'
import type { Metadata } from 'next'
import type { Product } from '@/types'

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await prisma.product.findUnique({ where: { slug, isActive: true }, select: { nameAr: true, shortDescAr: true } })
  if (!product) return { title: 'منتج غير موجود' }
  return { title: product.nameAr, description: product.shortDescAr ?? undefined }
}

async function getProduct(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug, isActive: true },
    include: {
      category: true,
      images: { orderBy: { sortOrder: 'asc' } },
      variants: { orderBy: { sortOrder: 'asc' } },
      reviews: { where: { isApproved: true }, include: { user: { select: { name: true, image: true } } }, orderBy: { createdAt: 'desc' }, take: 20 },
      _count: { select: { reviews: true, orderItems: true } },
    },
  })
  if (!product) return null

  const avgRating = product.reviews.length > 0
    ? product.reviews.reduce((a, r) => a + r.rating, 0) / product.reviews.length : 0

  const related = await prisma.product.findMany({
    where: { categoryId: product.categoryId, isActive: true, id: { not: product.id } },
    include: { images: { orderBy: { sortOrder: 'asc' } }, variants: { orderBy: { sortOrder: 'asc' } }, category: true, _count: { select: { reviews: true, orderItems: true } } },
    take: 4,
  })

  const fmt = (p: typeof product) => ({
    ...p,
    price: parseFloat(String(p.price)),
    comparePrice: p.comparePrice ? parseFloat(String(p.comparePrice)) : null,
    costPrice: p.costPrice ? parseFloat(String(p.costPrice)) : null,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
    variants: p.variants.map(v => ({ ...v, price: v.price ? parseFloat(String(v.price)) : null })),
    reviews: p.reviews.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })),
    avgRating,
  })

  return {
    product: fmt(product),
    related: related.map(r => ({
      ...r,
      price: parseFloat(String(r.price)),
      comparePrice: r.comparePrice ? parseFloat(String(r.comparePrice)) : null,
      costPrice: r.costPrice ? parseFloat(String(r.costPrice)) : null,
      createdAt: r.createdAt.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
      variants: r.variants.map(v => ({ ...v, price: v.price ? parseFloat(String(v.price)) : null })),
    })) as Product[],
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const data = await getProduct(slug)
  if (!data) notFound()
  const { product, related } = data
  const discount = calculateDiscount(product.price, product.comparePrice)

  return (
    <div className="min-h-screen bg-dark pt-24">
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-4 border-b border-gold/5">
        <nav className="flex items-center gap-2 text-xs text-white/30">
          <Link href="/" className="hover:text-gold transition-colors">الرئيسية</Link>
          <span>›</span>
          {product.category && <Link href={`/categories/${product.category.slug}`} className="hover:text-gold transition-colors">{product.category.nameAr}</Link>}
          <span>›</span>
          <span className="text-gold/70">{product.nameAr}</span>
        </nav>
      </div>

      {/* Product */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Images */}
          <ProductDetailClient product={product as Product} />
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-20 border-t border-gold/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <SectionHeader label="YOU MAY ALSO LIKE" title="قد يعجبكِ أيضاً" />
            <ProductGrid products={related} cols={4} />
          </div>
        </section>
      )}
    </div>
  )
}
