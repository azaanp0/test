import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const { code, subtotal } = await req.json()
    if (!code) return NextResponse.json({ error: 'الكود مطلوب' }, { status: 400 })

    const coupon = await prisma.coupon.findUnique({
      where: { code: code.toUpperCase(), isActive: true },
    })

    if (!coupon) return NextResponse.json({ error: 'كود الخصم غير صحيح' }, { status: 404 })

    if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
      return NextResponse.json({ error: 'انتهت صلاحية كود الخصم' }, { status: 400 })
    }

    if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) {
      return NextResponse.json({ error: 'تم الوصول للحد الأقصى لاستخدام هذا الكود' }, { status: 400 })
    }

    if (coupon.minOrderAmount && subtotal < parseFloat(String(coupon.minOrderAmount))) {
      return NextResponse.json({
        error: `الحد الأدنى للطلب ${parseFloat(String(coupon.minOrderAmount))} ر.س`,
      }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      coupon: {
        code: coupon.code,
        nameAr: coupon.nameAr,
        type: coupon.type,
        value: parseFloat(String(coupon.value)),
      },
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في التحقق من الكود' }, { status: 500 })
  }
}
