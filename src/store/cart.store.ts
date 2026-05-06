'use client'
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Product, ProductVariant, LocalCartItem } from '@/types'
import toast from 'react-hot-toast'

interface CartState {
  items: LocalCartItem[]
  isOpen: boolean
  couponCode: string
  couponDiscount: number
  couponType: 'PERCENTAGE' | 'FIXED' | 'FREE_SHIPPING' | null

  // Actions
  addItem: (product: Product, variant?: ProductVariant | null, quantity?: number) => void
  removeItem: (productId: string, variantId?: string | null) => void
  updateQuantity: (productId: string, variantId: string | null | undefined, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  applyCoupon: (code: string, discount: number, type: 'PERCENTAGE' | 'FIXED' | 'FREE_SHIPPING') => void
  removeCoupon: () => void

  // Computed
  getTotalItems: () => number
  getSubtotal: () => number
  getDiscount: () => number
  getShipping: () => number
  getTax: () => number
  getTotal: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      couponCode: '',
      couponDiscount: 0,
      couponType: null,

      addItem: (product, variant = null, quantity = 1) => {
        const { items } = get()
        const existingIdx = items.findIndex(
          (i) => i.productId === product.id && i.variantId === (variant?.id ?? null)
        )

        const effectiveStock = variant ? variant.stock : product.stock
        if (effectiveStock === 0) {
          toast.error('المنتج غير متوفر في المخزون')
          return
        }

        if (existingIdx >= 0) {
          const newQty = items[existingIdx].quantity + quantity
          if (newQty > effectiveStock) {
            toast.error(`لا يمكن إضافة أكثر من ${effectiveStock} قطعة`)
            return
          }
          const updated = [...items]
          updated[existingIdx] = { ...updated[existingIdx], quantity: newQty }
          set({ items: updated })
        } else {
          set({
            items: [
              ...items,
              { productId: product.id, variantId: variant?.id ?? null, quantity, product, variant },
            ],
          })
        }
        toast.success(`تم إضافة ${product.nameAr} للسلة`)
      },

      removeItem: (productId, variantId = null) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && i.variantId === variantId)
          ),
        }))
      },

      updateQuantity: (productId, variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, variantId)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId && i.variantId === variantId
              ? { ...i, quantity }
              : i
          ),
        }))
      },

      clearCart: () => set({ items: [], couponCode: '', couponDiscount: 0, couponType: null }),

      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      applyCoupon: (code, discount, type) => {
        set({ couponCode: code, couponDiscount: discount, couponType: type })
      },
      removeCoupon: () => set({ couponCode: '', couponDiscount: 0, couponType: null }),

      getTotalItems: () => get().items.reduce((acc, i) => acc + i.quantity, 0),

      getSubtotal: () =>
        get().items.reduce((acc, i) => {
          const price = i.variant?.price ?? i.product.price
          return acc + price * i.quantity
        }, 0),

      getDiscount: () => {
        const { couponDiscount, couponType } = get()
        const subtotal = get().getSubtotal()
        if (!couponType) return 0
        if (couponType === 'PERCENTAGE') return Math.round(subtotal * (couponDiscount / 100))
        if (couponType === 'FIXED') return Math.min(couponDiscount, subtotal)
        return 0
      },

      getShipping: () => {
        const { couponType } = get()
        if (couponType === 'FREE_SHIPPING') return 0
        const subtotal = get().getSubtotal()
        return subtotal >= 200 ? 0 : 25
      },

      getTax: () => {
        const subtotal = get().getSubtotal()
        const discount = get().getDiscount()
        return Math.round((subtotal - discount) * 0.15)
      },

      getTotal: () => {
        const subtotal = get().getSubtotal()
        const discount = get().getDiscount()
        const shipping = get().getShipping()
        const tax = get().getTax()
        return subtotal - discount + shipping + tax
      },
    }),
    {
      name: 'sahr-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items, couponCode: state.couponCode, couponDiscount: state.couponDiscount, couponType: state.couponType }),
    }
  )
)
