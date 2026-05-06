'use client'
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { Product } from '@/types'
import toast from 'react-hot-toast'

interface WishlistState {
  items: Array<{ productId: string; product: Product }>
  isOpen: boolean

  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  toggleItem: (product: Product) => void
  isInWishlist: (productId: string) => boolean
  clearWishlist: () => void
  toggleDrawer: () => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product) => {
        const exists = get().items.some((i) => i.productId === product.id)
        if (!exists) {
          set((s) => ({ items: [...s.items, { productId: product.id, product }] }))
          toast.success(`${product.nameAr} أُضيف للمفضلة`)
        }
      },

      removeItem: (productId) => {
        set((s) => ({ items: s.items.filter((i) => i.productId !== productId) }))
      },

      toggleItem: (product) => {
        const exists = get().isInWishlist(product.id)
        if (exists) {
          get().removeItem(product.id)
          toast(`تم حذف ${product.nameAr} من المفضلة`)
        } else {
          get().addItem(product)
        }
      },

      isInWishlist: (productId) => get().items.some((i) => i.productId === productId),

      clearWishlist: () => set({ items: [] }),

      toggleDrawer: () => set((s) => ({ isOpen: !s.isOpen })),
    }),
    {
      name: 'sahr-wishlist',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
)
