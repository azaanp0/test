import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(_: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    const product = await prisma.product.findUnique({
      where: { slug, isActive: true },
      include: {
        category: true,
        images: { orderBy: { sortOrder: 'asc' } },
        variants: { orderBy: { sortOrder: 'asc' } },
        reviews: {
          where: { isApproved: true },
          include: { user: { select: { name: true, image: true } } },
          orderBy: { createdAt: 'desc' },
          take: 20,
        },
        _count: { select: { reviews: true, orderItems: true } },
      },
    })

    if (!product) return NextResponse.json({ error: 'المنتج غير موجود' }, { status: 404 })

    const avgRating = product.reviews.length > 0
      ? product.reviews.reduce((a, r) => a + r.rating, 0) / product.reviews.length
      : 0

    // Related products
    const related = await prisma.product.findMany({
      where: { categoryId: product.categoryId, isActive: true, id: { not: product.id } },
      select: {
        id: true, nameAr: true, slug: true, price: true, comparePrice: true, stock: true,
        images: { where: { isPrimary: true }, take: 1 },
        _count: { select: { reviews: true } },
      },
      take: 4,
    })

    return NextResponse.json({
      ...product,
      price: parseFloat(String(product.price)),
      comparePrice: product.comparePrice ? parseFloat(String(product.comparePrice)) : null,
      avgRating,
      variants: product.variants.map(v => ({ ...v, price: v.price ? parseFloat(String(v.price)) : null })),
      related: related.map(r => ({ ...r, price: parseFloat(String(r.price)), comparePrice: r.comparePrice ? parseFloat(String(r.comparePrice)) : null })),
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في جلب المنتج' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    const body = await req.json()
    const { images, variants, ...data } = body

    const product = await prisma.product.update({
      where: { slug },
      data: {
        ...data,
        price: data.price ? parseFloat(data.price) : undefined,
        comparePrice: data.comparePrice ? parseFloat(data.comparePrice) : null,
      },
    })
    return NextResponse.json({ success: true, product })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في تحديث المنتج' }, { status: 500 })
  }
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    await prisma.product.update({ where: { slug }, data: { isActive: false } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في حذف المنتج' }, { status: 500 })
  }
}
