import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })

    const { id } = await params
    const order = await prisma.order.findFirst({
      where: { id, userId: session.user.id },
      include: {
        items: {
          include: {
            product: {
              include: { images: { where: { isPrimary: true }, take: 1 } },
            },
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
      items: order.items.map(item => ({
        ...item,
        price: parseFloat(String(item.price)),
        subtotal: parseFloat(String(item.subtotal)),
        image: item.product?.images?.[0]?.url ?? null,
      })),
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString(),
      statusLogs: order.statusLogs.map(l => ({ ...l, createdAt: l.createdAt.toISOString() })),
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في جلب الطلب' }, { status: 500 })
  }
}
