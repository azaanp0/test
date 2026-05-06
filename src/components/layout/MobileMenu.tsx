'use client'
import Link from 'next/link'
import { signOut } from 'next-auth/react'
import type { Session } from 'next-auth'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  links: { label: string; href: string }[]
  session: Session | null
}

export default function MobileMenu({ isOpen, onClose, links, session }: MobileMenuProps) {
  return (
    <>
      <div
        className={`fixed inset-0 bg-black/60 z-[3000] transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div className={`fixed top-0 left-0 bottom-0 w-80 bg-dark-50 border-r border-gold/15 z-[3100] flex flex-col transition-transform duration-400 ease-luxury ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-gold/10">
          <span className="font-serif text-2xl italic text-gold tracking-widest">سحر</span>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-gold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto py-6">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={onClose}
              className="block px-6 py-4 text-sm text-white/70 hover:text-gold border-b border-gold/5 tracking-wider hover:bg-gold/5 transition-all">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-gold/10 p-6 space-y-3">
          {session ? (
            <>
              <Link href="/account" onClick={onClose} className="flex items-center gap-3 text-sm text-white/70 hover:text-gold py-2 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                حسابي
              </Link>
              <button onClick={() => { signOut({ callbackUrl: '/' }); onClose() }} className="flex items-center gap-3 text-sm text-red-400 py-2 w-full text-right transition-colors hover:text-red-300">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16,17 21,12 16,7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                تسجيل الخروج
              </button>
            </>
          ) : (
            <>
              <Link href="/login" onClick={onClose} className="block w-full text-center py-3 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors">
                تسجيل الدخول
              </Link>
              <Link href="/register" onClick={onClose} className="block w-full text-center py-3 border border-gold/30 text-gold text-xs tracking-widest hover:bg-gold/5 transition-colors">
                إنشاء حساب
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  )
}
