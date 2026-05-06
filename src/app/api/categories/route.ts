import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const featured = searchParams.get('featured')
    const withCount = searchParams.get('withCount')

    const categories = await prisma.category.findMany({
      where: {
        isActive: true,
        parentId: null,
        ...(featured === 'true' ? { isFeatured: true } : {}),
      },
      include: {
        children: { where: { isActive: true } },
        ...(withCount === 'true' ? { _count: { select: { products: { where: { isActive: true } } } } } : {}),
      },
      orderBy: { sortOrder: 'asc' },
    })
    return NextResponse.json(categories)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في جلب الفئات' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const category = await prisma.category.create({ data: body })
    return NextResponse.json({ success: true, category }, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في إنشاء الفئة' }, { status: 500 })
  }
}
