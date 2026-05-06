'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/types'

interface SearchOverlayProps {
  isOpen: boolean
  onClose: () => void
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
      document.body.style.overflow = 'hidden'
    } else {
      setQuery('')
      setResults([])
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const search = useCallback(async (q: string) => {
    if (q.length < 2) { setResults([]); return }
    setLoading(true)
    try {
      const res = await fetch(`/api/products?search=${encodeURIComponent(q)}&limit=8`)
      const data = await res.json()
      setResults(data.items ?? [])
    } catch { setResults([]) }
    finally { setLoading(false) }
  }, [])

  const handleInput = (val: string) => {
    setQuery(val)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => search(val), 350)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[8500] flex flex-col" dir="rtl">
      <div className="absolute inset-0 bg-dark/97 backdrop-blur-lg" onClick={onClose} />
      <div className="relative z-10 flex flex-col items-center justify-start pt-24 px-6 min-h-screen">
        {/* Close */}
        <button onClick={onClose} className="absolute top-6 left-6 text-xs tracking-[4px] text-white/40 hover:text-gold transition-colors flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
          إغلاق
        </button>

        {/* Input */}
        <div className="w-full max-w-2xl mb-12">
          <p className="text-[11px] tracking-[6px] text-gold text-center mb-8">SEARCH</p>
          <div className="relative border-b border-gold/40">
            <input
              ref={inputRef}
              value={query}
              onChange={e => handleInput(e.target.value)}
              placeholder="ابحثي عن منتج، ماركة، فئة..."
              className="w-full bg-transparent py-4 text-2xl md:text-4xl text-center text-white placeholder-white/20 outline-none font-light"
            />
            {loading && (
              <div className="absolute left-0 bottom-4">
                <svg className="animate-spin w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        {results.length > 0 ? (
          <div className="w-full max-w-4xl">
            <p className="text-xs text-white/30 tracking-widest mb-6 text-center">{results.length} نتيجة</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {results.map(product => {
                const img = product.images?.find(i => i.isPrimary) ?? product.images?.[0]
                return (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    onClick={onClose}
                    className="group bg-dark-50 border border-gold/10 hover:border-gold/40 transition-all duration-300 p-3"
                  >
                    <div className="aspect-square bg-dark-100 mb-3 overflow-hidden">
                      {img ? (
                        <Image src={img.url} alt={product.nameAr} width={200} height={200}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-3xl text-white/10">✦</div>
                      )}
                    </div>
                    <p className="text-xs text-gold/60 tracking-widest mb-1">{product.brand}</p>
                    <p className="text-sm text-white/80 font-medium leading-snug mb-2 line-clamp-2">{product.nameAr}</p>
                    <p className="text-sm text-gold font-bold">{formatPrice(product.price)}</p>
                  </Link>
                )
              })}
            </div>
            <div className="text-center mt-8">
              <Link
                href={`/search?q=${encodeURIComponent(query)}`}
                onClick={onClose}
                className="text-xs text-gold border border-gold/30 px-6 py-2.5 hover:bg-gold hover:text-dark transition-all tracking-widest"
              >
                عرض جميع النتائج
              </Link>
            </div>
          </div>
        ) : query.length >= 2 && !loading ? (
          <div className="text-center py-12">
            <p className="text-white/30 text-lg mb-2">لا توجد نتائج لـ &ldquo;{query}&rdquo;</p>
            <p className="text-white/20 text-sm">جربي كلمة بحث أخرى</p>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-[11px] tracking-[4px] text-white/20">ابدئي الكتابة للبحث</p>
          </div>
        )}
      </div>
    </div>
  )
}
