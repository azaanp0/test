import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center text-center px-6">
      <p className="font-serif text-[120px] font-light italic text-gold/10 leading-none mb-4">404</p>
      <h1 className="font-serif text-3xl italic text-white/70 mb-3">الصفحة غير موجودة</h1>
      <p className="text-sm text-white/30 mb-8 max-w-sm">عذراً، الصفحة التي تبحثين عنها غير موجودة أو تم نقلها</p>
      <Link href="/" className="px-8 py-3.5 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors">
        العودة للرئيسية
      </Link>
    </div>
  )
}
