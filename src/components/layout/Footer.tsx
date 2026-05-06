import Link from 'next/link'

const FOOTER_LINKS = {
  shop: [
    { label: 'عطور', href: '/categories/otour' },
    { label: 'مكياج', href: '/categories/makeup' },
    { label: 'عناية بالبشرة', href: '/categories/skincare' },
    { label: 'عناية بالشعر', href: '/categories/haircare' },
    { label: 'العروض', href: '/sale' },
    { label: 'الجديد', href: '/new' },
  ],
  help: [
    { label: 'تتبع طلبك', href: '/track' },
    { label: 'سياسة الإرجاع', href: '/returns' },
    { label: 'الشحن والتوصيل', href: '/shipping' },
    { label: 'الأسئلة الشائعة', href: '/faq' },
    { label: 'تواصل معنا', href: '/contact' },
  ],
  about: [
    { label: 'قصتنا', href: '/about' },
    { label: 'مبادراتنا', href: '/initiatives' },
    { label: 'الاستدامة', href: '/sustainability' },
    { label: 'وظائف', href: '/careers' },
    { label: 'سياسة الخصوصية', href: '/privacy' },
  ],
}

const SOCIAL = [
  { name: 'instagram', href: '#', icon: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )},
  { name: 'x', href: '#', icon: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )},
  { name: 'tiktok', href: '#', icon: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.52V6.76a4.85 4.85 0 01-1.02-.07z"/>
    </svg>
  )},
  { name: 'youtube', href: '#', icon: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.95C18.88 4 12 4 12 4s-6.88 0-8.59.47a2.78 2.78 0 0 0-1.95 1.95A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.53C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="#0A0A0A"/>
    </svg>
  )},
]

export default function Footer() {
  return (
    <footer className="bg-dark-100 border-t border-gold/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="font-serif text-5xl font-light italic text-gold tracking-widest mb-5">Sahr</div>
            <p className="text-sm text-white/40 leading-relaxed font-light max-w-xs">
              سحر — بيت الجمال الفاخر. نقدم أرقى منتجات العطور والجمال المستوحاة من التراث العربي الأصيل مع لمسة عصرية راقية.
            </p>
            <div className="flex items-center gap-3 mt-8">
              {SOCIAL.map(s => (
                <a key={s.name} href={s.href} className="w-9 h-9 flex items-center justify-center border border-gold/20 text-gold/60 hover:bg-gold hover:text-dark hover:border-gold transition-all duration-300">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-[11px] tracking-[4px] text-gold mb-6 font-medium">تسوقي</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.shop.map(l => (
                <li key={l.href}><Link href={l.href} className="text-sm text-white/40 hover:text-gold/80 transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-[11px] tracking-[4px] text-gold mb-6 font-medium">خدمة العملاء</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.help.map(l => (
                <li key={l.href}><Link href={l.href} className="text-sm text-white/40 hover:text-gold/80 transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-[11px] tracking-[4px] text-gold mb-6 font-medium">عن سحر</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.about.map(l => (
                <li key={l.href}><Link href={l.href} className="text-sm text-white/40 hover:text-gold/80 transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gold/10 pt-12 mb-12">
          <div className="max-w-xl mx-auto text-center">
            <p className="text-[11px] tracking-[5px] text-gold mb-3">NEWSLETTER</p>
            <h3 className="font-serif text-2xl italic text-white/80 mb-6">اشتركي لتصلك أحدث العروض</h3>
            <form onSubmit={(e) => e.preventDefault()} className="flex border border-gold/30">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 bg-transparent px-5 py-3.5 text-sm text-white/70 placeholder-white/30 outline-none"
              />
              <button type="submit" className="px-6 py-3.5 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors shrink-0">
                اشتركي
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gold/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">© {new Date().getFullYear()} سحر. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-3">
            {['VISA', 'MC', 'MADA', 'APPLE PAY', 'COD'].map(m => (
              <span key={m} className="px-2.5 py-1 border border-white/10 text-[10px] text-white/30 tracking-wider">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
