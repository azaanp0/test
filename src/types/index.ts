// src/types/index.ts

export type UserRole = 'CUSTOMER' | 'ADMIN' | 'SUPER_ADMIN'
export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED'
export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED'
export type PaymentMethod = 'CASH_ON_DELIVERY' | 'BANK_TRANSFER' | 'CREDIT_CARD' | 'APPLE_PAY' | 'GOOGLE_PAY' | 'STRIPE'
export type CouponType = 'PERCENTAGE' | 'FIXED' | 'FREE_SHIPPING'

export interface User {
  id: string
  name?: string | null
  email: string
  image?: string | null
  phone?: string | null
  role: UserRole
  isActive: boolean
  createdAt: string
  _count?: { orders: number }
}

export interface Address {
  id: string
  userId: string
  fullName: string
  phone: string
  city: string
  district?: string | null
  street: string
  building?: string | null
  zipCode?: string | null
  country: string
  isDefault: boolean
  createdAt: string
}

export interface Category {
  id: string
  nameAr: string
  nameEn: string
  slug: string
  description?: string | null
  image?: string | null
  icon?: string | null
  parentId?: string | null
  sortOrder: number
  isActive: boolean
  isFeatured: boolean
  _count?: { products: number }
  children?: Category[]
}

export interface ProductImage {
  id: string
  productId: string
  url: string
  altAr?: string | null
  isPrimary: boolean
  sortOrder: number
}

export interface ProductVariant {
  id: string
  productId: string
  nameAr: string
  nameEn?: string | null
  sku?: string | null
  price?: number | null
  stock: number
  image?: string | null
  sortOrder: number
}

export interface Product {
  id: string
  nameAr: string
  nameEn?: string | null
  slug: string
  descriptionAr?: string | null
  shortDescAr?: string | null
  price: number
  comparePrice?: number | null
  costPrice?: number | null
  sku?: string | null
  categoryId: string
  brand?: string | null
  stock: number
  lowStockAlert: number
  trackInventory: boolean
  isActive: boolean
  isFeatured: boolean
  isNew: boolean
  isBestseller: boolean
  hasVariants: boolean
  tags: string[]
  createdAt: string
  updatedAt: string
  category?: Category
  images: ProductImage[]
  variants: ProductVariant[]
  reviews?: Review[]
  _count?: { reviews: number; orderItems: number }
  avgRating?: number
}

export interface CartItem {
  id: string
  userId?: string
  productId: string
  variantId?: string | null
  quantity: number
  product: Product
  variant?: ProductVariant | null
}

export interface WishlistItem {
  id: string
  productId: string
  product: Product
}

export interface OrderItem {
  id: string
  productId: string
  variantId?: string | null
  nameAr: string
  image?: string | null
  price: number
  quantity: number
  subtotal: number
  product?: Product
}

export interface OrderStatusLog {
  id: string
  orderId: string
  status: OrderStatus
  note?: string | null
  createdAt: string
}

export interface Order {
  id: string
  orderNumber: string
  userId?: string | null
  status: OrderStatus
  paymentStatus: PaymentStatus
  paymentMethod: PaymentMethod
  subtotal: number
  discountAmount: number
  shippingCost: number
  taxAmount: number
  total: number
  couponCode?: string | null
  notes?: string | null
  trackingNumber?: string | null
  shippedAt?: string | null
  deliveredAt?: string | null
  createdAt: string
  updatedAt: string
  shippingName?: string | null
  shippingPhone?: string | null
  shippingCity?: string | null
  shippingDistrict?: string | null
  shippingStreet?: string | null
  guestName?: string | null
  guestEmail?: string | null
  guestPhone?: string | null
  items: OrderItem[]
  statusLogs?: OrderStatusLog[]
  user?: User | null
}

export interface Coupon {
  id: string
  code: string
  nameAr: string
  type: CouponType
  value: number
  minOrderAmount?: number | null
  maxUses?: number | null
  usedCount: number
  isActive: boolean
  expiresAt?: string | null
  createdAt: string
}

export interface Review {
  id: string
  productId: string
  userId: string
  rating: number
  titleAr?: string | null
  bodyAr?: string | null
  isApproved: boolean
  createdAt: string
  user?: { name?: string | null; image?: string | null }
}

export interface Banner {
  id: string
  titleAr?: string | null
  subtitleAr?: string | null
  image: string
  imageMobile?: string | null
  link?: string | null
  buttonText?: string | null
  placement: string
  sortOrder: number
  isActive: boolean
  createdAt: string
}

export interface Notification {
  id: string
  userId: string
  titleAr: string
  bodyAr?: string | null
  type: string
  link?: string | null
  isRead: boolean
  createdAt: string
}

// ─── Cart Store Types ─────────────────────────────────────────────

export interface LocalCartItem {
  productId: string
  variantId?: string | null
  quantity: number
  product: Product
  variant?: ProductVariant | null
}

// ─── API Response Types ───────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// ─── Filter / Query Types ─────────────────────────────────────────

export interface ProductFilters {
  category?: string
  minPrice?: number
  maxPrice?: number
  brand?: string
  isNew?: boolean
  isFeatured?: boolean
  isBestseller?: boolean
  search?: string
  sort?: 'price_asc' | 'price_desc' | 'newest' | 'rating' | 'popular'
  page?: number
  limit?: number
}

export interface CheckoutData {
  fullName: string
  email: string
  phone: string
  city: string
  district?: string
  street: string
  building?: string
  zipCode?: string
  notes?: string
  paymentMethod: PaymentMethod
  couponCode?: string
  addressId?: string
  saveAddress?: boolean
}

// ─── Admin Analytics ──────────────────────────────────────────────

export interface DashboardStats {
  totalRevenue: number
  totalOrders: number
  totalCustomers: number
  totalProducts: number
  revenueGrowth: number
  ordersGrowth: number
  recentOrders: Order[]
  topProducts: Array<{ product: Product; totalSold: number; revenue: number }>
  ordersByStatus: Record<OrderStatus, number>
  revenueByMonth: Array<{ month: string; revenue: number; orders: number }>
}
