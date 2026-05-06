export const metadata = { title: 'سياسة الإرجاع' }

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-6 md:px-12 py-12">
        <div className="text-center mb-12">
          <p className="text-[11px] tracking-[8px] text-gold mb-3">RETURN POLICY</p>
          <h1 className="font-serif text-4xl italic text-white">سياسة الإرجاع والاستبدال</h1>
          <div className="w-12 h-px bg-gold mx-auto mt-4" />
        </div>
        <div className="space-y-6 text-sm text-white/50 leading-relaxed font-light">
          <div className="border border-gold/15 p-6">
            <p className="text-xs text-gold tracking-widest mb-4">الشروط العامة</p>
            <ul className="space-y-2 list-none">
              {[
                'يحق لكِ إرجاع المنتج خلال 30 يوماً من تاريخ الاستلام',
                'يجب أن يكون المنتج في حالته الأصلية غير مستخدم',
                'يجب أن يكون المنتج في عبوته الأصلية',
                'لا يُقبل إرجاع منتجات العطور بعد فتح العبوة',
              ].map(item => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-gold/40 mt-0.5 shrink-0">◎</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-gold/15 p-6">
            <p className="text-xs text-gold tracking-widest mb-4">كيفية الإرجاع</p>
            <ol className="space-y-3">
              {[
                'تواصلي مع فريق خدمة العملاء عبر البريد أو الهاتف',
                'أخبرينا برقم طلبكِ وسبب الإرجاع',
                'سيتم ترتيب استلام المنتج من عنوانكِ مجاناً',
                'يتم استرداد المبلغ خلال 5-7 أيام عمل',
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 border border-gold/30 text-gold text-[10px] flex items-center justify-center shrink-0 mt-0.5">{i+1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
