'use client'
import { useState } from 'react'
import Image from 'next/image'
import { useCartStore } from '@/store/cart.store'
import { useWishlistStore } from '@/store/wishlist.store'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import StarRating from '@/components/ui/StarRating'
import { formatPrice, calculateDiscount, formatDate } from '@/lib/utils'
import type { Product, ProductVariant } from '@/types'

export default function ProductDetailClient({ product }: { product: Product }) {
  const [currentImg, setCurrentImg] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(product.variants?.[0] ?? null)
  const [qty, setQty] = useState(1)
  const [adding, setAdding] = useState(false)
  const [tab, setTab] = useState<'desc' | 'reviews'>('desc')

  const addItem = useCartStore(s => s.addItem)
  const { toggleItem, isInWishlist } = useWishlistStore()
  const inWishlist = isInWishlist(product.id)

  const effectivePrice = selectedVariant?.price ?? product.price
  const effectiveStock = selectedVariant?.stock ?? product.stock
  const discount = calculateDiscount(product.price, product.comparePrice)

  const handleAdd = async () => {
    if (adding || effectiveStock === 0) return
    setAdding(true)
    addItem(product, selectedVariant, qty)
    setTimeout(() => setAdding(false), 1200)
  }

  return (
    <>
      {/* Images column */}
      <div className="space-y-4">
        {/* Main image */}
        <div className="aspect-square relative bg-dark-100 overflow-hidden">
          {product.images?.[currentImg] ? (
            <Image
              src={product.images[currentImg].url}
              alt={product.nameAr}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-8xl text-white/5">✦</div>
          )}
          {discount > 0 && <div className="absolute top-4 right-4"><Badge variant="sale">-{discount}%</Badge></div>}
          {product.isNew && <div className="absolute top-4 right-4 mt-8"><Badge variant="new">جديد</Badge></div>}
        </div>
        {/* Thumbnails */}
        {product.images?.length > 1 && (
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {product.images.map((img, i) => (
              <button key={img.id} onClick={() => setCurrentImg(i)}
                className={`relative w-20 h-20 shrink-0 border transition-all ${i === currentImg ? 'border-gold' : 'border-gold/10 opacity-50 hover:opacity-80'}`}>
                <Image src={img.url} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info column */}
      <div className="flex flex-col">
        <p className="text-[10px] tracking-[5px] text-gold/60 mb-3 font-medium">{product.brand} · {product.category?.nameAr}</p>
        <h1 className="text-3xl md:text-4xl font-medium text-white/90 leading-tight mb-4">{product.nameAr}</h1>

        {(product.avgRating ?? 0) > 0 && (
          <StarRating rating={product.avgRating ?? 0} size="md" showCount count={product._count?.reviews} className="mb-4" />
        )}

        {/* Price */}
        <div className="flex items-baseline gap-4 mb-6 py-5 border-y border-gold/10">
          <span className="text-3xl font-bold text-gold">{formatPrice(effectivePrice)}</span>
          {product.comparePrice && product.comparePrice > product.price && (
            <>
              <span className="text-lg text-white/30 line-through">{formatPrice(product.comparePrice)}</span>
              <span className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-0.5">وفري {discount}%</span>
            </>
          )}
        </div>

        {product.shortDescAr && <p className="text-sm text-white/50 leading-relaxed mb-6 font-light">{product.shortDescAr}</p>}

        {/* Variants */}
        {product.variants?.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs tracking-[3px] text-white/40">الحجم</p>
              {selectedVariant && <p className="text-xs text-gold">{selectedVariant.nameAr}</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              {product.variants.map(v => (
                <button key={v.id} onClick={() => setSelectedVariant(v)}
                  disabled={v.stock === 0}
                  className={`px-5 py-2.5 text-sm border transition-all ${selectedVariant?.id === v.id ? 'border-gold bg-gold/5 text-gold' : 'border-gold/20 text-white/50 hover:border-gold/50 hover:text-white/70'} ${v.stock === 0 ? 'opacity-30 cursor-not-allowed line-through' : ''}`}>
                  {v.nameAr}
                  {v.price && v.price !== product.price && <span className="mr-1.5 text-xs text-gold/60">{formatPrice(v.price)}</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quantity */}
        <div className="flex items-center gap-5 mb-6">
          <p className="text-xs tracking-[3px] text-white/40">الكمية</p>
          <div className="flex items-center border border-gold/20">
            <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-11 h-11 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors text-xl">−</button>
            <span className="w-12 text-center text-base">{qty}</span>
            <button onClick={() => setQty(q => Math.min(effectiveStock, q + 1))} className="w-11 h-11 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors text-xl">+</button>
          </div>
          <span className={`text-xs ${effectiveStock <= 5 && effectiveStock > 0 ? 'text-orange-400' : effectiveStock === 0 ? 'text-red-400' : 'text-white/30'}`}>
            {effectiveStock === 0 ? 'نفذ المخزون' : effectiveStock <= 5 ? `تبقى ${effectiveStock} فقط!` : 'متوفر'}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mb-6">
          <Button
            variant={adding ? 'gold' : 'primary'}
            size="lg"
            className="flex-1"
            disabled={effectiveStock === 0}
            onClick={handleAdd}
            loading={adding}
          >
            {effectiveStock === 0 ? 'نفذ المخزون' : adding ? 'تم الإضافة ✓' : 'أضيفي للسلة'}
          </Button>
          <button
            onClick={() => toggleItem(product)}
            className={`w-12 h-12 flex items-center justify-center border transition-all ${inWishlist ? 'border-gold bg-gold/10 text-gold' : 'border-gold/20 text-white/40 hover:border-gold hover:text-gold'}`}
            title="إضافة للمفضلة"
          >
            <svg className="w-5 h-5" fill={inWishlist ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-3 gap-4 py-5 border-t border-gold/10 mb-6">
          {[
            { icon: '🚚', text: 'شحن مجاني' },
            { icon: '✓', text: 'أصالة مضمونة' },
            { icon: '↺', text: 'استرداد 30 يوم' },
          ].map(b => (
            <div key={b.text} className="text-center">
              <div className="text-lg mb-1">{b.icon}</div>
              <p className="text-[10px] text-white/40 tracking-wide">{b.text}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div>
          <div className="flex border-b border-gold/10">
            {(['desc', 'reviews'] as const).map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-5 py-3 text-xs tracking-widest transition-all border-b-2 -mb-px ${tab === t ? 'border-gold text-gold' : 'border-transparent text-white/40 hover:text-white/70'}`}>
                {t === 'desc' ? 'التفاصيل' : `التقييمات (${product._count?.reviews ?? 0})`}
              </button>
            ))}
          </div>
          <div className="pt-5">
            {tab === 'desc' ? (
              <div className="text-sm text-white/50 leading-relaxed font-light space-y-3">
                {product.descriptionAr ? (
                  <p>{product.descriptionAr}</p>
                ) : <p className="text-white/20">لا يوجد وصف متاح.</p>}
                {product.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-3">
                    {product.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs border border-gold/15 text-white/30">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-5">
                {(product.reviews ?? []).length === 0 ? (
                  <p className="text-sm text-white/30 text-center py-6">لا توجد تقييمات بعد. كوني أول من يقيّم هذا المنتج!</p>
                ) : product.reviews?.map(r => (
                  <div key={r.id} className="border-b border-gold/8 pb-5">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-gold/10 border border-gold/20 flex items-center justify-center text-xs text-gold">{r.user?.name?.charAt(0) ?? '؟'}</div>
                        <p className="text-sm font-medium text-white/70">{r.user?.name ?? 'مجهول'}</p>
                      </div>
                      <p className="text-xs text-white/20">{formatDate(r.createdAt)}</p>
                    </div>
                    <StarRating rating={r.rating} size="sm" className="mb-2" />
                    {r.titleAr && <p className="text-sm font-medium text-white/70 mb-1">{r.titleAr}</p>}
                    {r.bodyAr && <p className="text-sm text-white/40 leading-relaxed">{r.bodyAr}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
