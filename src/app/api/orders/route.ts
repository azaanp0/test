import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { generateOrderNumber } from '@/lib/utils'
import { checkoutSchema } from '@/lib/validations'
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type OrderItemData = any

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    const body = await req.json()
    const { cartItems, ...checkoutData } = body
    const data = checkoutSchema.parse(checkoutData)

    if (!cartItems || cartItems.length === 0) {
      return NextResponse.json({ error: 'السلة فارغة' }, { status: 400 })
    }

    // Verify products and calculate totals
    let subtotal = 0
    const orderItems: OrderItemData[] = []

    for (const item of cartItems) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        include: { images: { where: { isPrimary: true }, take: 1 }, variants: true },
      })
      if (!product) continue

      const variant = item.variantId ? product.variants.find(v => v.id === item.variantId) : null
      const price = variant?.price ? parseFloat(String(variant.price)) : parseFloat(String(product.price))
      const itemTotal = price * item.quantity

      orderItems.push({
        productId: product.id,
        variantId: variant?.id ?? null,
        nameAr: product.nameAr,
        nameEn: product.nameEn ?? null,
        image: product.images[0]?.url ?? null,
        price,
        quantity: item.quantity,
        subtotal: itemTotal,
      })
      subtotal += itemTotal
    }

    // Apply coupon
    let discountAmount = 0
    let couponId: string | null = null
    if (data.couponCode) {
      const coupon = await prisma.coupon.findUnique({
        where: { code: data.couponCode, isActive: true },
      })
      if (coupon) {
        couponId = coupon.id
        const val = parseFloat(String(coupon.value))
        if (coupon.type === 'PERCENTAGE') discountAmount = Math.round(subtotal * val / 100)
        else if (coupon.type === 'FIXED') discountAmount = Math.min(val, subtotal)
        await prisma.coupon.update({ where: { id: coupon.id }, data: { usedCount: { increment: 1 } } })
      }
    }

    const taxableAmount = subtotal - discountAmount
    const taxAmount = Math.round(taxableAmount * 0.15)
    const shippingCost = subtotal >= 200 ? 0 : 25
    const total = taxableAmount + taxAmount + shippingCost

    // Create order
    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        userId: session?.user?.id ?? null,
        status: 'PENDING',
        paymentStatus: 'PENDING',
        paymentMethod: data.paymentMethod as never,
        subtotal,
        discountAmount,
        shippingCost,
        taxAmount,
        total,
        couponId,
        couponCode: data.couponCode ?? null,
        notes: data.notes ?? null,
        shippingName: data.fullName,
        shippingPhone: data.phone,
        shippingCity: data.city,
        shippingDistrict: data.district ?? null,
        shippingStreet: data.street,
        shippingZip: data.zipCode ?? null,
        guestEmail: session ? null : data.email,
        guestName: session ? null : data.fullName,
        guestPhone: session ? null : data.phone,
        items: { createMany: { data: orderItems } },
        statusLogs: { create: { status: 'PENDING', note: 'تم استلام الطلب' } },
      },
      include: { items: true },
    })

    // Notify user
    if (session?.user?.id) {
      await prisma.notification.create({
        data: {
          userId: session.user.id,
          titleAr: `تم استلام طلبك #${order.orderNumber}`,
          bodyAr: `سيتم التواصل معك خلال 24 ساعة لتأكيد الطلب`,
          type: 'ORDER',
          link: `/account/orders/${order.id}`,
        },
      })
    }

    return NextResponse.json({ success: true, order }, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في إنشاء الطلب' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })

    const orders = await prisma.order.findMany({
      where: { userId: session.user.id },
      include: {
        items: { include: { product: { include: { images: { where: { isPrimary: true }, take: 1 } } } } },
        statusLogs: { orderBy: { createdAt: 'asc' } },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(orders.map(o => ({
      ...o,
      subtotal: parseFloat(String(o.subtotal)),
      total: parseFloat(String(o.total)),
      taxAmount: parseFloat(String(o.taxAmount)),
      discountAmount: parseFloat(String(o.discountAmount)),
      shippingCost: parseFloat(String(o.shippingCost)),
    })))
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطأ في جلب الطلبات' }, { status: 500 })
  }
}
