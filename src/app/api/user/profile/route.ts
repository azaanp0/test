import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import bcrypt from 'bcryptjs'

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { id: true, name: true, email: true, phone: true, image: true, role: true, createdAt: true },
    })
    return NextResponse.json(user)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
    const { name, phone, password } = await req.json()
    const updateData: { name?: string; phone?: string; password?: string } = {}
    if (name) updateData.name = name
    if (phone) updateData.phone = phone
    if (password) updateData.password = await bcrypt.hash(password, 12)
    const user = await prisma.user.update({ where: { id: session.user.id }, data: updateData })
    return NextResponse.json({ success: true, user })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في تحديث الملف الشخصي' }, { status: 500 })
  }
}
