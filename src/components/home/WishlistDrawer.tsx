'use client'
import Link from 'next/link'
import Image from 'next/image'
import Drawer from '@/components/ui/Drawer'
import { useWishlistStore } from '@/store/wishlist.store'
import { useCartStore } from '@/store/cart.store'
import { formatPrice } from '@/lib/utils'

export default function WishlistDrawer() {
  const { items, removeItem, isOpen, toggleDrawer } = useWishlistStore()
  const addToCart = useCartStore(s => s.addItem)

  return (
    <Drawer isOpen={isOpen} onClose={toggleDrawer} side="right" title="قائمة الأمنيات" width="w-[400px] max-w-full">
      <div className="flex flex-col h-full">
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="w-14 h-14 border border-gold/20 flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-gold/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </div>
              <p className="text-white/40 text-sm mb-1">لا توجد منتجات في المفضلة</p>
              <p className="text-xs text-white/20">احفظي المنتجات التي تعجبكِ</p>
            </div>
          ) : (
            <div className="space-y-0">
              {items.map(({ product }) => {
                const img = product.images?.find(i => i.isPrimary) ?? product.images?.[0]
                return (
                  <div key={product.id} className="flex gap-3 py-4 border-b border-gold/8">
                    <Link href={`/products/${product.slug}`} onClick={toggleDrawer} className="w-16 h-20 bg-dark-100 shrink-0 relative overflow-hidden">
                      {img && <Image src={img.url} alt={product.nameAr} fill className="object-cover" />}
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link href={`/products/${product.slug}`} onClick={toggleDrawer}
                        className="text-sm font-medium text-white/80 hover:text-gold transition-colors block line-clamp-2 leading-snug mb-1">
                        {product.nameAr}
                      </Link>
                      <p className="text-sm font-bold text-gold mb-2">{formatPrice(product.price)}</p>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => { addToCart(product); }}
                          disabled={product.stock === 0}
                          className="text-[10px] border border-gold/30 text-gold px-2 py-1 hover:bg-gold hover:text-dark transition-all disabled:opacity-30 disabled:cursor-not-allowed tracking-widest"
                        >
                          {product.stock === 0 ? 'نفذ' : 'للسلة'}
                        </button>
                        <button onClick={() => removeItem(product.id)} className="text-[10px] text-white/20 hover:text-red-400 transition-colors">
                          ✕
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gold/10 p-6 flex-shrink-0">
            <Link href="/wishlist" onClick={toggleDrawer}
              className="block w-full text-center py-3 border border-gold/30 text-gold text-xs tracking-widest hover:bg-gold hover:text-dark transition-all">
              عرض كل المفضلة ({items.length})
            </Link>
          </div>
        )}
      </div>
    </Drawer>
  )
}
