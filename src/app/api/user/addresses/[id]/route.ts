import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
    const { id } = await params
    const body = await req.json()
    if (body.isDefault) {
      await prisma.address.updateMany({ where: { userId: session.user.id }, data: { isDefault: false } })
    }
    const address = await prisma.address.update({ where: { id, userId: session.user.id }, data: body })
    return NextResponse.json({ success: true, address })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ' }, { status: 500 })
  }
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
    const { id } = await params
    await prisma.address.delete({ where: { id, userId: session.user.id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ' }, { status: 500 })
  }
}
