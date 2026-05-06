'use client'
import { useState } from 'react'

const FAQS = [
  {
    q: 'هل المنتجات أصيلة 100%؟',
    a: 'نعم، جميع منتجات سحر أصيلة 100% ومستوردة مباشرة من المصادر المعتمدة. نلتزم بأعلى معايير الجودة.',
  },
  {
    q: 'ما هي سياسة الشحن والتوصيل؟',
    a: 'نوفر شحناً مجانياً للطلبات التي تتجاوز 200 ريال. أما الطلبات دون ذلك فتكلفة الشحن 25 ريالاً. يتم التوصيل خلال 24-48 ساعة للمدن الرئيسية.',
  },
  {
    q: 'هل يمكنني إرجاع المنتج؟',
    a: 'نعم، نقبل الإرجاع خلال 30 يوماً من تاريخ الاستلام، شريطة أن يكون المنتج في حالته الأصلية ولم يُستخدم.',
  },
  {
    q: 'ما هي طرق الدفع المتاحة؟',
    a: 'نقبل: الدفع عند الاستلام، التحويل البنكي، Visa/Mastercard، Apple Pay، وGoogle Pay.',
  },
  {
    q: 'كيف أتتبع طلبي؟',
    a: 'يمكنكِ تتبع طلبك من خلال صفحة "تتبع الطلب" باستخدام رقم الطلب المرسل إلى بريدك الإلكتروني.',
  },
  {
    q: 'هل توجد عروض وخصومات؟',
    a: 'نعم! اشتركي في نشرتنا البريدية للحصول على عروض حصرية. أيضاً يمكنك استخدام كودات الخصم المتاحة.',
  },
]

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-6 md:px-12 py-12">
        <div className="text-center mb-12">
          <p className="text-[11px] tracking-[8px] text-gold mb-3">FAQ</p>
          <h1 className="font-serif text-4xl italic text-white mb-2">الأسئلة الشائعة</h1>
          <div className="w-12 h-px bg-gold mx-auto mt-4" />
        </div>

        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <div key={i} className="border border-gold/15 overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-right hover:bg-white/2 transition-colors"
              >
                <span className="text-sm font-medium text-white/80">{faq.q}</span>
                <span className={`text-gold/60 transition-transform duration-300 shrink-0 mr-4 text-lg ${open === i ? 'rotate-45' : ''}`}>+</span>
              </button>
              {open === i && (
                <div className="px-5 pb-4 border-t border-gold/8 animate-slide-down">
                  <p className="text-sm text-white/50 leading-relaxed pt-3 font-light">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
