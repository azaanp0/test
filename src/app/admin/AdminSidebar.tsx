'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'

const NAV = [
  { href: '/admin', label: 'الرئيسية', icon: '◈' },
  { href: '/admin/products', label: 'المنتجات', icon: '◻' },
  { href: '/admin/orders', label: 'الطلبات', icon: '◎' },
  { href: '/admin/customers', label: 'العملاء', icon: '◉' },
  { href: '/admin/categories', label: 'الفئات', icon: '◇' },
  { href: '/admin/coupons', label: 'الكوبونات', icon: '◐' },
  { href: '/admin/reviews', label: 'التقييمات', icon: '◇' },
  { href: '/admin/inventory', label: 'المخزون', icon: '◑' },
  { href: '/admin/banners', label: 'البانرات', icon: '▣' },
  { href: '/admin/settings', label: 'الإعدادات', icon: '⊙' },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  return (
    <aside className="w-64 bg-dark-100 border-l border-gold/10 flex flex-col shrink-0 min-h-screen">
      <div className="p-6 border-b border-gold/10">
        <Link href="/" className="font-serif text-xl italic text-gold tracking-widest block">Sahr Admin</Link>
        <p className="text-[10px] text-white/25 tracking-widest mt-1">لوحة التحكم</p>
      </div>
      <nav className="flex-1 py-4 px-3">
        {NAV.map(item => (
          <Link key={item.href} href={item.href}
            className={`admin-nav-item ${pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href)) ? 'active' : ''}`}>
            <span className="text-base w-5 text-center">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-gold/10 space-y-2">
        <Link href="/" className="admin-nav-item text-xs" target="_blank">← عرض المتجر</Link>
        <button onClick={() => signOut({ callbackUrl: '/login' })} className="admin-nav-item w-full text-red-400 hover:text-red-300 hover:bg-red-500/5 text-xs">
          <span>⊗</span> تسجيل الخروج
        </button>
      </div>
    </aside>
  )
}
