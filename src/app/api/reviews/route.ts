import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { reviewSchema } from '@/lib/validations'

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'يجب تسجيل الدخول أولاً' }, { status: 401 })

    const body = await req.json()
    const data = reviewSchema.parse(body)

    const review = await prisma.review.upsert({
      where: { productId_userId: { productId: data.productId, userId: session.user.id } },
      update: { rating: data.rating, titleAr: data.titleAr, bodyAr: data.bodyAr },
      create: { ...data, userId: session.user.id, isApproved: false },
    })
    return NextResponse.json({ success: true, review }, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في إضافة التقييم' }, { status: 500 })
  }
}
