import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('البريد الإلكتروني غير صحيح'),
  password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
})

export const registerSchema = z.object({
  name: z.string().min(2, 'الاسم يجب أن يكون حرفين على الأقل').max(60),
  email: z.string().email('البريد الإلكتروني غير صحيح'),
  password: z.string().min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل'),
  phone: z.string().optional(),
})

export const addressSchema = z.object({
  fullName: z.string().min(2, 'الاسم مطلوب'),
  phone: z.string().min(9, 'رقم الهاتف غير صحيح'),
  city: z.string().min(1, 'المدينة مطلوبة'),
  district: z.string().optional(),
  street: z.string().min(3, 'الشارع مطلوب'),
  building: z.string().optional(),
  zipCode: z.string().optional(),
  isDefault: z.boolean().optional(),
})

export const checkoutSchema = z.object({
  fullName: z.string().min(2, 'الاسم مطلوب'),
  email: z.string().email('البريد الإلكتروني غير صحيح'),
  phone: z.string().min(9, 'رقم الهاتف غير صحيح'),
  city: z.string().min(1, 'المدينة مطلوبة'),
  district: z.string().optional(),
  street: z.string().min(3, 'الشارع مطلوب'),
  building: z.string().optional(),
  zipCode: z.string().optional(),
  notes: z.string().optional(),
  paymentMethod: z.enum(['CASH_ON_DELIVERY', 'BANK_TRANSFER', 'CREDIT_CARD', 'APPLE_PAY', 'GOOGLE_PAY', 'STRIPE']),
  couponCode: z.string().optional(),
  addressId: z.string().optional(),
  saveAddress: z.boolean().optional(),
})

export const productSchema = z.object({
  nameAr: z.string().min(2, 'اسم المنتج مطلوب'),
  nameEn: z.string().optional(),
  slug: z.string().optional(),
  descriptionAr: z.string().optional(),
  shortDescAr: z.string().optional(),
  price: z.number().min(0, 'السعر غير صحيح'),
  comparePrice: z.number().optional().nullable(),
  costPrice: z.number().optional().nullable(),
  sku: z.string().optional(),
  categoryId: z.string().min(1, 'الفئة مطلوبة'),
  brand: z.string().optional(),
  stock: z.number().min(0),
  lowStockAlert: z.number().min(0),
  isActive: z.boolean(),
  isFeatured: z.boolean(),
  isNew: z.boolean(),
  isBestseller: z.boolean(),
  tags: z.array(z.string()),
})

export const couponSchema = z.object({
  code: z.string().min(2).max(20).toUpperCase(),
  nameAr: z.string().min(2),
  type: z.enum(['PERCENTAGE', 'FIXED', 'FREE_SHIPPING']),
  value: z.number().min(0),
  minOrderAmount: z.number().optional().nullable(),
  maxUses: z.number().optional().nullable(),
  isActive: z.boolean(),
  expiresAt: z.string().optional().nullable(),
})

export const categorySchema = z.object({
  nameAr: z.string().min(2, 'الاسم العربي مطلوب'),
  nameEn: z.string().min(2, 'الاسم الإنجليزي مطلوب'),
  slug: z.string().optional(),
  description: z.string().optional(),
  icon: z.string().optional(),
  parentId: z.string().optional().nullable(),
  sortOrder: z.number().min(0),
  isActive: z.boolean(),
  isFeatured: z.boolean(),
})

export const reviewSchema = z.object({
  productId: z.string(),
  rating: z.number().min(1).max(5),
  titleAr: z.string().optional(),
  bodyAr: z.string().optional(),
})

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type AddressInput = z.infer<typeof addressSchema>
export type CheckoutInput = z.infer<typeof checkoutSchema>
export type ProductInput = z.infer<typeof productSchema>
export type CouponInput = z.infer<typeof couponSchema>
export type CategoryInput = z.infer<typeof categorySchema>
export type ReviewInput = z.infer<typeof reviewSchema>
