import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function GET(_: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    const product = await prisma.product.findUnique({ where: { slug }, select: { id: true } })
    if (!product) return NextResponse.json({ error: 'المنتج غير موجود' }, { status: 404 })

    const reviews = await prisma.review.findMany({
      where: { productId: product.id, isApproved: true },
      include: { user: { select: { name: true, image: true } } },
      orderBy: { createdAt: 'desc' },
    })

    const avgRating = reviews.length > 0
      ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length : 0

    return NextResponse.json({
      reviews: reviews.map(r => ({ ...r, createdAt: r.createdAt.toISOString() })),
      avgRating,
      total: reviews.length,
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ' }, { status: 500 })
  }
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'يجب تسجيل الدخول' }, { status: 401 })

    const { slug } = await params
    const product = await prisma.product.findUnique({ where: { slug }, select: { id: true } })
    if (!product) return NextResponse.json({ error: 'المنتج غير موجود' }, { status: 404 })

    const { rating, titleAr, bodyAr } = await req.json()
    if (!rating || rating < 1 || rating > 5) return NextResponse.json({ error: 'التقييم يجب أن يكون بين 1 و 5' }, { status: 400 })

    const review = await prisma.review.upsert({
      where: { productId_userId: { productId: product.id, userId: session.user.id } },
      update: { rating, titleAr, bodyAr },
      create: { productId: product.id, userId: session.user.id, rating, titleAr, bodyAr, isApproved: true },
      include: { user: { select: { name: true, image: true } } },
    })

    return NextResponse.json({ success: true, review: { ...review, createdAt: review.createdAt.toISOString() } }, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في إضافة التقييم' }, { status: 500 })
  }
}
