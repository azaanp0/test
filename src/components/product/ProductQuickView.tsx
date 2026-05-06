'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import StarRating from '@/components/ui/StarRating'
import { useCartStore } from '@/store/cart.store'
import { useWishlistStore } from '@/store/wishlist.store'
import { formatPrice, calculateDiscount } from '@/lib/utils'
import type { Product, ProductVariant } from '@/types'

interface Props { product: Product; onClose: () => void }

export default function ProductQuickView({ product, onClose }: Props) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(product.variants?.[0] ?? null)
  const [qty, setQty] = useState(1)
  const [currentImg, setCurrentImg] = useState(0)
  const addItem = useCartStore(s => s.addItem)
  const { toggleItem, isInWishlist } = useWishlistStore()
  const inWishlist = isInWishlist(product.id)
  const discount = calculateDiscount(product.price, product.comparePrice)
  const effectivePrice = selectedVariant?.price ?? product.price
  const effectiveStock = selectedVariant?.stock ?? product.stock

  return (
    <Modal isOpen onClose={onClose} size="xl">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Images */}
        <div className="relative bg-dark-100">
          <div className="aspect-square relative overflow-hidden">
            {product.images?.[currentImg] ? (
              <Image src={product.images[currentImg].url} alt={product.nameAr} fill className="object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl text-white/10">✦</div>
            )}
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-1.5 p-3">
              {product.images.map((img, i) => (
                <button key={img.id} onClick={() => setCurrentImg(i)}
                  className={`w-14 h-14 relative border transition-all ${i === currentImg ? 'border-gold' : 'border-transparent opacity-50 hover:opacity-80'}`}>
                  <Image src={img.url} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="p-8 flex flex-col overflow-y-auto max-h-[80vh] md:max-h-none">
          <p className="text-[10px] tracking-[4px] text-gold/70 mb-2">{product.brand} · {product.category?.nameAr}</p>
          <h2 className="text-2xl font-medium text-white/90 leading-snug mb-3">{product.nameAr}</h2>

          {(product.avgRating ?? 0) > 0 && (
            <StarRating rating={product.avgRating ?? 0} size="md" showCount count={product._count?.reviews} className="mb-4" />
          )}

          <div className="flex items-baseline gap-3 mb-5">
            <span className="text-2xl font-bold text-gold">{formatPrice(effectivePrice)}</span>
            {product.comparePrice && product.comparePrice > product.price && (
              <>
                <span className="text-base text-white/30 line-through">{formatPrice(product.comparePrice)}</span>
                <span className="text-xs text-red-400 bg-red-500/10 px-2 py-0.5">-{discount}%</span>
              </>
            )}
          </div>

          {product.shortDescAr && (
            <p className="text-sm text-white/50 leading-relaxed mb-6 font-light">{product.shortDescAr}</p>
          )}

          {/* Variants */}
          {product.variants?.length > 0 && (
            <div className="mb-6">
              <p className="text-xs tracking-[3px] text-white/40 mb-3">الحجم</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map(v => (
                  <button key={v.id} onClick={() => setSelectedVariant(v)}
                    className={`px-4 py-2 text-xs border transition-all ${selectedVariant?.id === v.id ? 'border-gold bg-gold/5 text-gold' : 'border-gold/20 text-white/50 hover:border-gold/50'} ${v.stock === 0 ? 'opacity-30 cursor-not-allowed line-through' : ''}`}
                    disabled={v.stock === 0}>
                    {v.nameAr}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Qty */}
          <div className="flex items-center gap-4 mb-6">
            <p className="text-xs tracking-[3px] text-white/40">الكمية</p>
            <div className="flex items-center border border-gold/20">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors text-lg">−</button>
              <span className="w-10 text-center text-sm">{qty}</span>
              <button onClick={() => setQty(q => Math.min(effectiveStock, q + 1))} className="w-10 h-10 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors text-lg">+</button>
            </div>
            <span className="text-xs text-white/30">{effectiveStock > 0 ? `${effectiveStock} متوفر` : 'نفذ'}</span>
          </div>

          <Button variant="primary" fullWidth size="lg"
            disabled={effectiveStock === 0}
            onClick={() => { addItem(product, selectedVariant, qty); onClose() }}>
            {effectiveStock === 0 ? 'نفذ المخزون' : 'أضيفي للسلة'}
          </Button>

          <div className="flex gap-3 mt-3">
            <button onClick={() => toggleItem(product)}
              className={`flex-1 py-3 text-xs border tracking-widest transition-all ${inWishlist ? 'border-gold bg-gold/5 text-gold' : 'border-gold/20 text-white/50 hover:border-gold/40 hover:text-gold'}`}>
              {inWishlist ? '✓ في المفضلة' : '♡ المفضلة'}
            </button>
            <Link href={`/products/${product.slug}`} onClick={onClose}
              className="flex-1 py-3 text-xs border border-gold/20 text-white/50 hover:border-gold/40 hover:text-gold transition-all text-center tracking-widest">
              التفاصيل الكاملة
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  )
}
