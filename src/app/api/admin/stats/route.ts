import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user || !['ADMIN', 'SUPER_ADMIN'].includes(session.user.role)) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 403 })
    }

    const now = new Date()
    const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1)
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1)
    const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0)

    const [
      totalOrders, totalCustomers, totalProducts, totalRevenue,
      lastMonthOrders, lastMonthRevenue,
      recentOrders, ordersByStatus,
    ] = await Promise.all([
      prisma.order.count({ where: { createdAt: { gte: thisMonthStart } } }),
      prisma.user.count({ where: { role: 'CUSTOMER' } }),
      prisma.product.count({ where: { isActive: true } }),
      prisma.order.aggregate({
        where: { paymentStatus: 'PAID', createdAt: { gte: thisMonthStart } },
        _sum: { total: true },
      }),
      prisma.order.count({ where: { createdAt: { gte: lastMonthStart, lte: lastMonthEnd } } }),
      prisma.order.aggregate({
        where: { paymentStatus: 'PAID', createdAt: { gte: lastMonthStart, lte: lastMonthEnd } },
        _sum: { total: true },
      }),
      prisma.order.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
          user: { select: { name: true, email: true } },
          items: { take: 1 },
        },
      }),
      prisma.order.groupBy({ by: ['status'], _count: { status: true } }),
    ])

    // Monthly revenue for chart (last 6 months)
    const revenueByMonth = []
    for (let i = 5; i >= 0; i--) {
      const start = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 0)
      const [rev, cnt] = await Promise.all([
        prisma.order.aggregate({ where: { paymentStatus: 'PAID', createdAt: { gte: start, lte: end } }, _sum: { total: true } }),
        prisma.order.count({ where: { createdAt: { gte: start, lte: end } } }),
      ])
      revenueByMonth.push({
        month: start.toLocaleDateString('ar-SA', { month: 'short', year: 'numeric' }),
        revenue: parseFloat(String(rev._sum.total ?? 0)),
        orders: cnt,
      })
    }

    // Top products
    const topProductsRaw = await prisma.orderItem.groupBy({
      by: ['productId'],
      _sum: { quantity: true, subtotal: true },
      orderBy: { _sum: { quantity: 'desc' } },
      take: 5,
    })
    const topProducts = await Promise.all(
      topProductsRaw.map(async (item) => {
        const product = await prisma.product.findUnique({
          where: { id: item.productId },
          select: { id: true, nameAr: true, price: true, images: { where: { isPrimary: true }, take: 1 } },
        })
        return {
          product,
          totalSold: item._sum.quantity ?? 0,
          revenue: parseFloat(String(item._sum.subtotal ?? 0)),
        }
      })
    )

    const revenueGrowth = lastMonthRevenue._sum.total
      ? (((totalRevenue._sum.total ?? 0) - (lastMonthRevenue._sum.total ?? 0)) / parseFloat(String(lastMonthRevenue._sum.total))) * 100
      : 0
    const ordersGrowth = lastMonthOrders > 0
      ? ((totalOrders - lastMonthOrders) / lastMonthOrders) * 100
      : 0

    const statusMap: Record<string, number> = {}
    ordersByStatus.forEach(s => { statusMap[s.status] = s._count.status })

    return NextResponse.json({
      totalRevenue: parseFloat(String(totalRevenue._sum.total ?? 0)),
      totalOrders,
      totalCustomers,
      totalProducts,
      revenueGrowth: Math.round(revenueGrowth),
      ordersGrowth: Math.round(ordersGrowth),
      recentOrders: recentOrders.map(o => ({
        ...o,
        total: parseFloat(String(o.total)),
        subtotal: parseFloat(String(o.subtotal)),
      })),
      topProducts,
      ordersByStatus: statusMap,
      revenueByMonth,
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في جلب الإحصائيات' }, { status: 500 })
  }
}
