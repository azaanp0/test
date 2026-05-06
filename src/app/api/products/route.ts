import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PrismaWhere = any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PrismaOrderBy = any

const PRODUCT_SELECT = {
  id: true, nameAr: true, nameEn: true, slug: true,
  shortDescAr: true, price: true, comparePrice: true,
  stock: true, isActive: true, isFeatured: true, isNew: true,
  isBestseller: true, brand: true, tags: true, createdAt: true,
  category: { select: { id: true, nameAr: true, slug: true } },
  images: { select: { id: true, url: true, isPrimary: true }, orderBy: { sortOrder: 'asc' as const } },
  variants: { select: { id: true, nameAr: true, price: true, stock: true }, orderBy: { sortOrder: 'asc' as const } },
  _count: { select: { reviews: true, orderItems: true } },
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const page = parseInt(searchParams.get('page') ?? '1')
    const limit = parseInt(searchParams.get('limit') ?? '12')
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const brand = searchParams.get('brand')
    const isFeatured = searchParams.get('isFeatured')
    const isNew = searchParams.get('isNew')
    const isBestseller = searchParams.get('isBestseller')
    const sort = searchParams.get('sort') ?? 'newest'

    const where: PrismaWhere = { isActive: true }
    if (category) where.category = { slug: category }
    if (search) where.OR = [
      { nameAr: { contains: search, mode: 'insensitive' } },
      { nameEn: { contains: search, mode: 'insensitive' } },
      { brand: { contains: search, mode: 'insensitive' } },
    ]
    if (minPrice || maxPrice) where.price = {
      gte: minPrice ? parseFloat(minPrice) : undefined,
      lte: maxPrice ? parseFloat(maxPrice) : undefined,
    }
    if (brand) where.brand = { contains: brand, mode: 'insensitive' }
    if (isFeatured === 'true') where.isFeatured = true
    if (isNew === 'true') where.isNew = true
    if (isBestseller === 'true') where.isBestseller = true

    const orderBy: PrismaOrderBy =
      sort === 'price_asc' ? { price: 'asc' } :
      sort === 'price_desc' ? { price: 'desc' } :
      sort === 'popular' ? { orderItems: { _count: 'desc' } } :
      { createdAt: 'desc' }

    const [items, total] = await Promise.all([
      prisma.product.findMany({
        where, select: PRODUCT_SELECT, orderBy,
        skip: (page - 1) * limit, take: limit,
      }),
      prisma.product.count({ where }),
    ])

    return NextResponse.json({
      items: items.map(formatProduct),
      total, page, limit,
      totalPages: Math.ceil(total / limit),
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في جلب المنتجات' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { images, variants, ...data } = body

    const product = await prisma.product.create({
      data: {
        ...data,
        price: parseFloat(data.price),
        comparePrice: data.comparePrice ? parseFloat(data.comparePrice) : null,
        costPrice: data.costPrice ? parseFloat(data.costPrice) : null,
        images: images ? { create: images } : undefined,
        variants: variants ? { create: variants } : undefined,
      },
      select: PRODUCT_SELECT,
    })
    return NextResponse.json({ success: true, product: formatProduct(product) }, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في إنشاء المنتج' }, { status: 500 })
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function formatProduct(p: any) {
  return {
    ...p,
    price: parseFloat(p.price),
    comparePrice: p.comparePrice ? parseFloat(p.comparePrice) : null,
    variants: p.variants?.map((v: { price?: string | null;[k: string]: unknown }) => ({
      ...v,
      price: v.price ? parseFloat(v.price as string) : null,
    })),
  }
}
