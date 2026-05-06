const FEATURES = [
  { icon: '🚚', title: 'شحن مجاني', desc: 'للطلبات فوق 200 ر.س' },
  { icon: '✓', title: 'أصالة مضمونة', desc: 'منتجات أصيلة 100%' },
  { icon: '↺', title: 'استرداد سهل', desc: 'خلال 30 يوماً' },
  { icon: '☎', title: 'دعم 24/7', desc: 'خبراء جمال متخصصون' },
]

export default function FeaturesBar() {
  return (
    <div className="border-y border-gold/10 bg-dark-100">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-x-reverse divide-gold/10">
          {FEATURES.map(f => (
            <div key={f.title} className="flex items-center gap-4 py-6 px-6 group">
              <div className="w-10 h-10 border border-gold/20 flex items-center justify-center text-gold/60 group-hover:border-gold group-hover:text-gold transition-all duration-300 shrink-0 text-base">
                {f.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-white/80">{f.title}</p>
                <p className="text-xs text-white/30">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
