import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth()
    if (!session?.user || !['ADMIN', 'SUPER_ADMIN'].includes(session.user.role)) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 403 })
    }

    const { id } = await params
    const { status, note, trackingNumber } = await req.json()

    const order = await prisma.order.update({
      where: { id },
      data: {
        status,
        trackingNumber: trackingNumber ?? undefined,
        shippedAt: status === 'SHIPPED' ? new Date() : undefined,
        deliveredAt: status === 'DELIVERED' ? new Date() : undefined,
        paymentStatus: status === 'DELIVERED' ? 'PAID' : undefined,
        statusLogs: { create: { status, note } },
      },
      include: { items: true, statusLogs: { orderBy: { createdAt: 'asc' } } },
    })

    // Notify user
    if (order.userId) {
      const statusLabels: Record<string, string> = {
        CONFIRMED: 'تم تأكيد طلبك',
        SHIPPED: 'تم شحن طلبك',
        DELIVERED: 'تم تسليم طلبك',
        CANCELLED: 'تم إلغاء طلبك',
      }
      if (statusLabels[status]) {
        await prisma.notification.create({
          data: {
            userId: order.userId,
            titleAr: `${statusLabels[status]} #${order.orderNumber}`,
            bodyAr: note ?? null,
            type: 'ORDER',
            link: `/account/orders/${order.id}`,
          },
        })
      }
    }

    return NextResponse.json({ success: true, order: { ...order, total: parseFloat(String(order.total)) } })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في تحديث الطلب' }, { status: 500 })
  }
}
