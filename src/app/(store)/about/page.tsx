import SectionHeader from '@/components/ui/SectionHeader'

export const metadata = { title: 'قصتنا' }

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      {/* Hero */}
      <div className="relative h-80 bg-dark-100 flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.08),transparent_60%)]" />
        <div className="text-center relative z-10">
          <p className="text-[11px] tracking-[8px] text-gold mb-3">OUR STORY</p>
          <h1 className="font-serif text-5xl md:text-7xl italic text-white">قصتنا</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <SectionHeader label="OUR MISSION" title="رسالتنا" center={false} />
            <p className="text-sm text-white/50 leading-relaxed font-light">
              في سحر، نؤمن بأن الجمال تعبير عن الهوية والأصالة. أسّسنا متجرنا برؤية واضحة: تقديم أرقى منتجات العطور والجمال، مستوحاةً من التراث العربي العريق، لكل امرأة تستحق الأفضل.
            </p>
            <p className="text-sm text-white/40 leading-relaxed font-light mt-4">
              كل منتج نختاره يمر بمعايير صارمة للجودة والأصالة. نتعاون مع أفضل دور العطور والجمال حول العالم لنضمن لكِ تجربة استثنائية في كل مرة.
            </p>
          </div>
          <div className="border border-gold/15 p-8 text-center">
            <div className="font-serif text-7xl italic text-gold mb-3">سحر</div>
            <p className="text-[11px] tracking-[6px] text-white/30">LUXURY · BEAUTY · HERITAGE</p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <SectionHeader label="OUR VALUES" title="قيمنا" description="المبادئ التي نلتزم بها في كل خطوة" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '◈', title: 'الجودة الفاخرة', desc: 'نختار بعناية كل منتج بمعايير صارمة لضمان أعلى مستويات الجودة' },
              { icon: '◎', title: 'الأصالة العربية', desc: 'نفخر بجذورنا العربية ونسعى لتعزيز الهوية الثقافية الأصيلة' },
              { icon: '◉', title: 'رضا العميلة', desc: 'عميلتنا هي محور كل قرار نتخذه، وسعادتها هدفنا الأول والأخير' },
            ].map(v => (
              <div key={v.title} className="border border-gold/15 p-6 hover:border-gold/30 transition-all text-center">
                <div className="text-3xl text-gold/30 mb-4">{v.icon}</div>
                <h3 className="text-base font-medium text-white/80 mb-3">{v.title}</h3>
                <p className="text-xs text-white/40 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { value: '+500', label: 'منتج فاخر' },
            { value: '+50K', label: 'عميلة سعيدة' },
            { value: '100%', label: 'أصالة مضمونة' },
            { value: '24/7', label: 'دعم متواصل' },
          ].map(s => (
            <div key={s.label} className="border border-gold/15 p-5 text-center">
              <p className="font-serif text-3xl italic text-gold mb-1">{s.value}</p>
              <p className="text-xs text-white/30 tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
