import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user || !['ADMIN', 'SUPER_ADMIN'].includes(session.user.role)) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 403 })
    }

    const formData = await req.formData()
    const file = formData.get('file') as File | null

    if (!file) return NextResponse.json({ error: 'لم يتم إرفاق ملف' }, { status: 400 })

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
    if (!cloudName) {
      // Return a placeholder if Cloudinary not configured
      return NextResponse.json({
        url: `https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800`,
        note: 'Cloudinary not configured — placeholder returned',
      })
    }

    const uploadFormData = new FormData()
    uploadFormData.append('file', file)
    uploadFormData.append('upload_preset', 'sahr_unsigned')
    uploadFormData.append('folder', 'sahr-products')

    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: 'POST',
      body: uploadFormData,
    })

    if (!res.ok) throw new Error('Upload failed')
    const data = await res.json()
    return NextResponse.json({ url: data.secure_url })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'فشل رفع الصورة' }, { status: 500 })
  }
}
