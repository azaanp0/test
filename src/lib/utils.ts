import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { OrderStatus, PaymentStatus } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(amount: number, currency = 'SAR'): string {
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  }).format(new Date(date))
}

export function generateOrderNumber(): string {
  const year = new Date().getFullYear()
  const random = Math.floor(100000 + Math.random() * 900000)
  return `SAH-${year}${random}`
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[\s\W-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function getOrderStatusLabel(status: OrderStatus): string {
  const labels: Record<OrderStatus, string> = {
    PENDING: 'قيد الانتظار',
    CONFIRMED: 'تم التأكيد',
    PROCESSING: 'قيد التحضير',
    SHIPPED: 'تم الشحن',
    DELIVERED: 'تم التسليم',
    CANCELLED: 'ملغي',
    REFUNDED: 'مُسترد',
  }
  return labels[status] ?? status
}

export function getOrderStatusColor(status: OrderStatus): string {
  const colors: Record<OrderStatus, string> = {
    PENDING: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
    CONFIRMED: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    PROCESSING: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    SHIPPED: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
    DELIVERED: 'bg-green-500/10 text-green-400 border-green-500/30',
    CANCELLED: 'bg-red-500/10 text-red-400 border-red-500/30',
    REFUNDED: 'bg-gray-500/10 text-gray-400 border-gray-500/30',
  }
  return colors[status] ?? ''
}

export function getPaymentStatusLabel(status: PaymentStatus): string {
  const labels: Record<PaymentStatus, string> = {
    PENDING: 'قيد الانتظار',
    PAID: 'مدفوع',
    FAILED: 'فشل',
    REFUNDED: 'مُسترد',
  }
  return labels[status] ?? status
}

export function getPaymentMethodLabel(method: string): string {
  const labels: Record<string, string> = {
    CASH_ON_DELIVERY: 'الدفع عند الاستلام',
    BANK_TRANSFER: 'تحويل بنكي',
    CREDIT_CARD: 'بطاقة ائتمانية',
    APPLE_PAY: 'Apple Pay',
    GOOGLE_PAY: 'Google Pay',
    STRIPE: 'Stripe',
  }
  return labels[method] ?? method
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length).trim() + '...'
}

export function calculateDiscount(price: number, comparePrice: number | null | undefined): number {
  if (!comparePrice || comparePrice <= price) return 0
  return Math.round(((comparePrice - price) / comparePrice) * 100)
}

export function getProductPrice(product: { price: number; variants: Array<{ price?: number | null }> }): number {
  return product.price
}

export function isLowStock(stock: number, threshold = 5): boolean {
  return stock > 0 && stock <= threshold
}

export function isOutOfStock(stock: number): boolean {
  return stock === 0
}

export function buildSearchParams(params: Record<string, string | number | boolean | undefined | null>): string {
  const searchParams = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, String(value))
    }
  }
  return searchParams.toString()
}

export const CITIES_SA = [
  'الرياض', 'جدة', 'مكة المكرمة', 'المدينة المنورة', 'الدمام',
  'الخبر', 'الظهران', 'تبوك', 'أبها', 'القصيم', 'حائل',
  'الطائف', 'نجران', 'جازان', 'الجوف', 'الباحة', 'عرعر',
]

export const PAYMENT_METHODS = [
  { id: 'CASH_ON_DELIVERY', nameAr: 'الدفع عند الاستلام', icon: '💵', available: true },
  { id: 'BANK_TRANSFER', nameAr: 'تحويل بنكي', icon: '🏦', available: true },
  { id: 'CREDIT_CARD', nameAr: 'Visa / Mastercard', icon: '💳', available: true },
  { id: 'APPLE_PAY', nameAr: 'Apple Pay', icon: '🍎', available: true },
  { id: 'GOOGLE_PAY', nameAr: 'Google Pay', icon: '🔵', available: true },
] as const
