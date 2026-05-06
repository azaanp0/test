import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const orderNumber = searchParams.get('orderNumber')

    if (!orderNumber) return NextResponse.json({ error: 'رقم الطلب مطلوب' }, { status: 400 })

    const order = await prisma.order.findFirst({
      where: { orderNumber: { equals: orderNumber, mode: 'insensitive' } },
      include: {
        items: {
          include: {
            product: { include: { images: { where: { isPrimary: true }, take: 1 } } },
          },
        },
        statusLogs: { orderBy: { createdAt: 'asc' } },
      },
    })

    if (!order) return NextResponse.json({ error: 'الطلب غير موجود' }, { status: 404 })

    return NextResponse.json({
      ...order,
      subtotal: parseFloat(String(order.subtotal)),
      total: parseFloat(String(order.total)),
      taxAmount: parseFloat(String(order.taxAmount)),
      shippingCost: parseFloat(String(order.shippingCost)),
      discountAmount: parseFloat(String(order.discountAmount)),
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في تتبع الطلب' }, { status: 500 })
  }
}
