export const metadata = { title: 'سياسة الخصوصية' }

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-6 md:px-12 py-12">
        <div className="text-center mb-12">
          <p className="text-[11px] tracking-[8px] text-gold mb-3">PRIVACY POLICY</p>
          <h1 className="font-serif text-4xl italic text-white">سياسة الخصوصية</h1>
          <div className="w-12 h-px bg-gold mx-auto mt-4" />
        </div>
        <div className="prose prose-sm text-white/50 leading-relaxed space-y-6">
          {[
            { title: 'جمع البيانات', content: 'نجمع المعلومات الضرورية لتقديم خدماتنا، بما في ذلك بيانات التسجيل وبيانات الطلبات والمعلومات المالية.' },
            { title: 'استخدام البيانات', content: 'نستخدم بياناتكِ لمعالجة الطلبات، وتقديم الدعم، وإرسال التحديثات الهامة، وتحسين تجربتكِ في المتجر.' },
            { title: 'حماية البيانات', content: 'نطبق أعلى معايير الأمان لحماية بياناتكِ الشخصية باستخدام تشفير SSL وبروتوكولات الأمان المتقدمة.' },
            { title: 'مشاركة البيانات', content: 'لا نبيع أو نشارك بياناتكِ الشخصية مع أطراف ثالثة باستثناء ما هو ضروري لتقديم خدمات الشحن والدفع.' },
            { title: 'حقوقكِ', content: 'يحق لكِ الاطلاع على بياناتكِ، وتعديلها، وطلب حذفها في أي وقت بالتواصل مع فريق الدعم.' },
          ].map(s => (
            <div key={s.title} className="border border-gold/10 p-5">
              <h2 className="text-sm font-medium text-white/80 mb-2">{s.title}</h2>
              <p className="text-sm">{s.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
