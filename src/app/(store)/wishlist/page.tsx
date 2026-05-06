'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useWishlistStore } from '@/store/wishlist.store'
import { useCartStore } from '@/store/cart.store'
import { formatPrice } from '@/lib/utils'

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore()
  const addToCart = useCartStore(s => s.addItem)

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-dark pt-28 flex flex-col items-center justify-center text-center px-6">
        <div className="w-20 h-20 border border-gold/20 flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-gold/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </div>
        <h1 className="font-serif text-3xl italic text-white/70 mb-3">قائمة الأمنيات فارغة</h1>
        <p className="text-white/30 text-sm mb-8">احفظي المنتجات التي تعجبكِ لتجديها بسهولة</p>
        <Link href="/" className="px-8 py-3.5 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors">
          تصفحي المنتجات
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-8">
        <h1 className="font-serif text-3xl italic text-gold mb-8">قائمة الأمنيات ({items.length})</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px">
          {items.map(({ product }) => {
            const img = product.images?.find(i => i.isPrimary) ?? product.images?.[0]
            return (
              <div key={product.id} className="bg-dark-50 group">
                <div className="aspect-[3/4] relative bg-dark-100 overflow-hidden">
                  {img ? (
                    <Image src={img.url} alt={product.nameAr} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl text-white/10">✦</div>
                  )}
                  <button onClick={() => removeItem(product.id)}
                    className="absolute top-3 left-3 w-8 h-8 bg-dark/70 border border-red-500/30 text-red-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white text-xs">
                    ✕
                  </button>
                </div>
                <div className="p-4">
                  <p className="text-[10px] tracking-[3px] text-gold/60 mb-1">{product.brand}</p>
                  <Link href={`/products/${product.slug}`} className="text-sm font-medium text-white/80 hover:text-gold transition-colors block mb-2 line-clamp-2">
                    {product.nameAr}
                  </Link>
                  <p className="text-base font-bold text-gold mb-3">{formatPrice(product.price)}</p>
                  <button onClick={() => addToCart(product)} disabled={product.stock === 0}
                    className="w-full py-2.5 text-xs border border-gold/30 text-gold hover:bg-gold hover:text-dark transition-all tracking-widest disabled:opacity-30 disabled:cursor-not-allowed">
                    {product.stock === 0 ? 'نفذ' : 'أضيفي للسلة'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
