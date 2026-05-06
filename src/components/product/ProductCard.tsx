'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useCartStore } from '@/store/cart.store'
import { useWishlistStore } from '@/store/wishlist.store'
import { formatPrice, calculateDiscount } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import StarRating from '@/components/ui/StarRating'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
  onQuickView?: (product: Product) => void
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [hovered, setHovered] = useState(false)
  const [adding, setAdding] = useState(false)
  const addItem = useCartStore(s => s.addItem)
  const { toggleItem, isInWishlist } = useWishlistStore()
  const inWishlist = isInWishlist(product.id)

  const primaryImg = product.images?.find(i => i.isPrimary) ?? product.images?.[0]
  const secondImg = product.images?.find(i => !i.isPrimary)
  const discount = calculateDiscount(product.price, product.comparePrice)
  const outOfStock = product.stock === 0

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (outOfStock || adding) return
    setAdding(true)
    addItem(product)
    setTimeout(() => setAdding(false), 1000)
  }

  return (
    <div
      className="group product-card-hover bg-dark-50 relative flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <Link href={`/products/${product.slug}`} className="block relative overflow-hidden aspect-[3/4] bg-dark-100">
        {primaryImg ? (
          <>
            <Image
              src={primaryImg.url}
              alt={product.nameAr}
              fill
              className={`object-cover transition-all duration-700 ${hovered && secondImg ? 'opacity-0' : 'opacity-100'}`}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
            {secondImg && (
              <Image
                src={secondImg.url}
                alt={product.nameAr}
                fill
                className={`object-cover transition-all duration-700 absolute inset-0 ${hovered ? 'opacity-100' : 'opacity-0'}`}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl text-white/10">✦</div>
        )}

        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          {product.isNew && <Badge variant="new">جديد</Badge>}
          {discount > 0 && <Badge variant="sale">-{discount}%</Badge>}
          {outOfStock && <Badge variant="sold">نفذ</Badge>}
        </div>

        {/* Actions overlay */}
        <div className={`absolute top-3 left-3 flex flex-col gap-2 transition-all duration-300 ${hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
          <button
            onClick={e => { e.preventDefault(); toggleItem(product) }}
            className={`w-9 h-9 flex items-center justify-center border transition-all duration-200 ${inWishlist ? 'bg-gold border-gold text-dark' : 'bg-dark/80 border-gold/30 text-gold hover:bg-gold hover:text-dark'}`}
            title="المفضلة"
          >
            <svg className="w-4 h-4" fill={inWishlist ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
          {onQuickView && (
            <button
              onClick={e => { e.preventDefault(); onQuickView(product) }}
              className="w-9 h-9 flex items-center justify-center border border-gold/30 bg-dark/80 text-gold hover:bg-gold hover:text-dark transition-all duration-200"
              title="عرض سريع"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
              </svg>
            </button>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-[10px] tracking-[3px] text-gold/70 mb-1.5 font-medium">{product.brand}</p>
        <Link href={`/products/${product.slug}`} className="text-sm font-medium text-white/80 hover:text-gold transition-colors leading-snug mb-2 line-clamp-2 flex-1">
          {product.nameAr}
        </Link>
        {(product.avgRating ?? 0) > 0 && (
          <div className="mb-2">
            <StarRating rating={product.avgRating ?? 0} showCount count={product._count?.reviews} />
          </div>
        )}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-lg font-bold text-gold">{formatPrice(product.price)}</span>
          {product.comparePrice && product.comparePrice > product.price && (
            <span className="text-xs text-white/30 line-through">{formatPrice(product.comparePrice)}</span>
          )}
        </div>
        <button
          onClick={handleAddToCart}
          disabled={outOfStock || adding}
          className={`w-full py-2.5 text-xs tracking-widest font-medium border transition-all duration-300 ${
            outOfStock
              ? 'border-white/10 text-white/20 cursor-not-allowed'
              : adding
              ? 'bg-gold border-gold text-dark'
              : 'border-gold/30 text-gold hover:bg-gold hover:text-dark hover:border-gold'
          }`}
        >
          {outOfStock ? 'نفذ المخزون' : adding ? '✓ تم الإضافة' : 'أضيفي للسلة'}
        </button>
      </div>
    </div>
  )
}
