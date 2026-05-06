'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { useCartStore } from '@/store/cart.store'
import { useWishlistStore } from '@/store/wishlist.store'
import CartDrawer from '@/components/cart/CartDrawer'
import SearchOverlay from '@/components/layout/SearchOverlay'
import MobileMenu from '@/components/layout/MobileMenu'

const NAV_LINKS = [
  { label: 'عطور', href: '/categories/otour' },
  { label: 'مكياج', href: '/categories/makeup' },
  { label: 'عناية بالبشرة', href: '/categories/skincare' },
  { label: 'الجديد', href: '/new' },
  { label: 'العروض', href: '/sale' },
  { label: 'الأكثر مبيعاً', href: '/bestsellers' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { data: session } = useSession()
  const cartCount = useCartStore(s => s.getTotalItems())
  const wishlistCount = useWishlistStore(s => s.items.length)
  const openCart = useCartStore(s => s.openCart)
  const isCartOpen = useCartStore(s => s.isOpen)
  const closeCart = useCartStore(s => s.closeCart)
  const isWishlistOpen = useWishlistStore(s => s.isOpen)
  const toggleWishlist = useWishlistStore(s => s.toggleDrawer)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <nav className={`fixed top-0 inset-x-0 z-[1000] transition-all duration-500 ${
        scrolled ? 'glass border-b border-gold/10 py-0' : 'py-2'
      }`}>
        {/* Ticker bar */}
        <div className="bg-gold py-2 overflow-hidden">
          <div className="animate-ticker flex gap-16 whitespace-nowrap">
            {Array.from({ length: 4 }).map((_, i) =>
              ['✦ شحن مجاني للطلبات فوق 200 ر.س', '✦ منتجات أصيلة 100%', '✦ عروض حصرية', '✦ توصيل في 24 ساعة', '✦ استرداد مضمون 30 يوم'].map((msg, j) => (
                <span key={`${i}-${j}`} className="text-[11px] tracking-widest text-dark font-medium">{msg}</span>
              ))
            )}
          </div>
        </div>

        <div className="flex items-center justify-between h-[72px] px-6 md:px-12 max-w-[1440px] mx-auto">
          {/* Logo */}
          <Link href="/" className="font-serif text-3xl font-light italic text-gold tracking-widest shrink-0">
            Sahr · سحر
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[13px] tracking-widest text-white/70 hover:text-gold transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 right-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="w-10 h-10 flex items-center justify-center text-white/70 hover:text-gold transition-colors"
              aria-label="بحث"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </button>

            {/* Wishlist */}
            <button
              onClick={toggleWishlist}
              className="relative w-10 h-10 flex items-center justify-center text-white/70 hover:text-gold transition-colors"
              aria-label="المفضلة"
            >
              <svg className="w-5 h-5" fill={wishlistCount > 0 ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} style={wishlistCount > 0 ? { color: '#C9A84C' } : {}}>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -left-1 w-4 h-4 bg-gold text-dark text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={openCart}
              className="relative w-10 h-10 flex items-center justify-center text-white/70 hover:text-gold transition-colors"
              aria-label="السلة"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -left-1 w-4 h-4 bg-gold text-dark text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </button>

            {/* Account */}
            {session ? (
              <div className="relative group">
                <button className="w-10 h-10 flex items-center justify-center text-white/70 hover:text-gold transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                  </svg>
                </button>
                <div className="absolute left-0 top-full mt-2 w-48 bg-dark-50 border border-gold/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 animate-slide-down">
                  <div className="px-4 py-3 border-b border-gold/10">
                    <p className="text-xs text-white/60 truncate">{session.user.name}</p>
                  </div>
                  {['ADMIN','SUPER_ADMIN'].includes(session.user.role) && (
                    <Link href="/admin" className="block px-4 py-2.5 text-xs text-gold tracking-wider hover:bg-gold/5 transition-colors">
                      لوحة التحكم
                    </Link>
                  )}
                  <Link href="/account" className="block px-4 py-2.5 text-xs text-white/70 tracking-wider hover:text-gold hover:bg-gold/5 transition-colors">حسابي</Link>
                  <Link href="/account/orders" className="block px-4 py-2.5 text-xs text-white/70 tracking-wider hover:text-gold hover:bg-gold/5 transition-colors">طلباتي</Link>
                  <button onClick={() => signOut({ callbackUrl: '/' })} className="block w-full text-right px-4 py-2.5 text-xs text-red-400 tracking-wider hover:bg-red-500/5 transition-colors">
                    تسجيل الخروج
                  </button>
                </div>
              </div>
            ) : (
              <Link href="/login" className="hidden md:flex items-center gap-2 border border-gold/30 px-4 py-2 text-xs text-gold tracking-widest hover:bg-gold hover:text-dark transition-all duration-300">
                دخول
              </Link>
            )}

            {/* Hamburger */}
            <button onClick={() => setMobileOpen(true)} className="lg:hidden w-10 h-10 flex items-center justify-center text-white/70 hover:text-gold">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={closeCart} />

      {/* Search Overlay */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} links={NAV_LINKS} session={session} />
    </>
  )
}
