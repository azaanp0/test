import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user || !['ADMIN', 'SUPER_ADMIN'].includes(session.user.role)) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 403 })
    }

    const { searchParams } = new URL(req.url)
    const filter = searchParams.get('filter') // 'low' | 'out' | 'all'

    const where =
      filter === 'out' ? { stock: 0, isActive: true } :
      filter === 'low' ? { stock: { gt: 0, lte: 10 }, isActive: true } :
      { isActive: true }

    const products = await prisma.product.findMany({
      where,
      select: {
        id: true, nameAr: true, sku: true, stock: true, lowStockAlert: true,
        images: { where: { isPrimary: true }, take: 1 },
        category: { select: { nameAr: true } },
      },
      orderBy: { stock: 'asc' },
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user || !['ADMIN', 'SUPER_ADMIN'].includes(session.user.role)) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 403 })
    }

    const { productId, stock } = await req.json()
    const product = await prisma.product.update({
      where: { id: productId },
      data: { stock },
    })
    return NextResponse.json({ success: true, product })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في تحديث المخزون' }, { status: 500 })
  }
}
