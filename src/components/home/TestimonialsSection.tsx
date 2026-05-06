import SectionHeader from '@/components/ui/SectionHeader'
import StarRating from '@/components/ui/StarRating'

const TESTIMONIALS = [
  { name: 'نورة العتيبي', title: 'عميلة مميزة', rating: 5, text: 'منذ أول طلب وأنا مخلصة لسحر. المنتجات أصيلة، التغليف فاخر والتوصيل سريع. لا أتسوق من أي مكان آخر!' },
  { name: 'سارة الزهراني', title: 'منذ 3 سنوات', rating: 5, text: 'عطر الليل الذهبي من سحر لم أجد له مثيلاً في أي متجر آخر. فريق الخدمة محترف جداً وإجابتهم سريعة.' },
  { name: 'ريم الشهري', title: 'ولاء دائم', rating: 5, text: 'سيروم الذهب معجزة حقيقية! بشرتي تحولت تماماً بعد أسبوعين. الآن أطلب من سحر شهرياً دون تردد.' },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-dark-100 border-y border-gold/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <SectionHeader label="CLIENT REVIEWS" title="آراء عملائنا" description="تجارب حقيقية من عملاء يثقون في سحر" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="border border-gold/10 p-8 hover:border-gold/30 transition-all duration-300 group relative">
              <div className="absolute top-6 left-8 font-serif text-7xl text-gold/10 leading-none select-none">"</div>
              <div className="relative">
                <StarRating rating={t.rating} size="sm" className="mb-5" />
                <p className="text-sm text-white/60 leading-relaxed mb-6 font-light italic">{t.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gold/10 border border-gold/20 flex items-center justify-center text-gold text-sm font-medium">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white/80">{t.name}</p>
                    <p className="text-xs text-gold/60">{t.title}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
