'use client'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Suspense } from 'react'

function SuccessContent() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get('order')

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center px-6 text-center">
      <div className="max-w-lg">
        {/* Icon */}
        <div className="w-24 h-24 border border-gold/30 rounded-full flex items-center justify-center mx-auto mb-8 animate-scale-in">
          <svg className="w-12 h-12 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20 6L9 17l-5-5" />
          </svg>
        </div>

        <p className="text-[11px] tracking-[8px] text-gold mb-3">ORDER CONFIRMED</p>
        <h1 className="font-serif text-4xl md:text-6xl italic text-white mb-4">شكراً لكِ!</h1>
        <p className="text-lg text-white/60 mb-2">تم استلام طلبكِ بنجاح</p>

        {orderNumber && (
          <div className="inline-block border border-gold/20 px-6 py-3 mb-8">
            <p className="text-[10px] tracking-[4px] text-white/30 mb-1">رقم الطلب</p>
            <p className="text-lg text-gold font-medium tracking-widest">#{orderNumber}</p>
          </div>
        )}

        <div className="border border-gold/10 p-6 mb-8 text-right">
          <p className="text-sm text-white/50 leading-relaxed">
            سيتم التواصل معكِ خلال ٢٤ ساعة لتأكيد الطلب وتحديد موعد التوصيل.
            يمكنكِ متابعة حالة طلبكِ عبر رقم الطلب أعلاه.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="px-8 py-3.5 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors">
            متابعة التسوق
          </Link>
          <Link href="/track" className="px-8 py-3.5 border border-gold/30 text-gold text-xs tracking-widest hover:bg-gold/5 transition-colors">
            تتبع طلبي
          </Link>
          {orderNumber && (
            <Link href="/account/orders" className="px-8 py-3.5 border border-gold/20 text-white/40 text-xs tracking-widest hover:text-gold hover:border-gold/40 transition-colors">
              طلباتي
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-dark" />}>
      <SuccessContent />
    </Suspense>
  )
}
