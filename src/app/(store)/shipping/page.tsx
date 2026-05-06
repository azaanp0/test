export const metadata = { title: 'سياسة الشحن' }

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-6 md:px-12 py-12">
        <div className="text-center mb-12">
          <p className="text-[11px] tracking-[8px] text-gold mb-3">SHIPPING POLICY</p>
          <h1 className="font-serif text-4xl italic text-white">سياسة الشحن والتوصيل</h1>
          <div className="w-12 h-px bg-gold mx-auto mt-4" />
        </div>
        <div className="space-y-8 text-sm text-white/50 leading-relaxed font-light">
          {[
            { title: 'مناطق التوصيل', content: 'نوفر التوصيل لجميع مناطق المملكة العربية السعودية عبر شركات شحن معتمدة.' },
            { title: 'تكاليف الشحن', content: 'شحن مجاني للطلبات التي تتجاوز 200 ريال. تكلفة الشحن للطلبات الأقل: 25 ريالاً.' },
            { title: 'مواعيد التوصيل', content: 'الرياض وجدة والدمام: 24-48 ساعة. المدن الأخرى: 2-4 أيام عمل.' },
            { title: 'تتبع الطلب', content: 'ستصلكِ رسالة SMS وبريد إلكتروني يحتوي على رقم التتبع فور شحن طلبكِ.' },
            { title: 'الطلبات السريعة', content: 'نوفر خدمة التوصيل السريع خلال نفس اليوم للرياض وجدة بتكلفة إضافية 50 ريالاً.' },
          ].map(s => (
            <div key={s.title} className="border border-gold/10 p-5">
              <h2 className="text-sm font-medium text-white/80 mb-2 tracking-wide">{s.title}</h2>
              <p>{s.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
