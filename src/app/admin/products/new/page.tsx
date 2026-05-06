'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'
import type { Category } from '@/types'

export default function NewProductPage() {
  const router = useRouter()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    nameAr: '', nameEn: '', descriptionAr: '', shortDescAr: '',
    price: '', comparePrice: '', costPrice: '', sku: '',
    categoryId: '', brand: 'سحر', stock: '0', lowStockAlert: '5',
    isActive: true, isFeatured: false, isNew: true, isBestseller: false,
    tags: '',
    images: [{ url: '', isPrimary: true }],
    variants: [] as { nameAr: string; price: string; stock: string }[],
  })

  useEffect(() => {
    fetch('/api/categories').then(r => r.json()).then(setCategories)
  }, [])

  const set = (k: string, v: unknown) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.nameAr || !form.categoryId || !form.price) {
      toast.error('الاسم، الفئة، والسعر مطلوبة')
      return
    }
    setLoading(true)
    try {
      const body = {
        ...form,
        price: parseFloat(form.price),
        comparePrice: form.comparePrice ? parseFloat(form.comparePrice) : null,
        costPrice: form.costPrice ? parseFloat(form.costPrice) : null,
        stock: parseInt(form.stock),
        lowStockAlert: parseInt(form.lowStockAlert),
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
        slug: form.nameEn?.toLowerCase().replace(/\s+/g, '-') || form.nameAr.replace(/\s+/g, '-') + '-' + Date.now(),
        images: form.images.filter(i => i.url),
        variants: form.variants.map(v => ({ ...v, price: parseFloat(v.price), stock: parseInt(v.stock) })),
      }
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) throw new Error((await res.json()).error)
      toast.success('تم إضافة المنتج بنجاح')
      router.push('/admin/products')
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'حدث خطأ')
    } finally { setLoading(false) }
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => router.back()} className="text-white/40 hover:text-gold transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" d="M15 19l-7-7 7-7"/></svg>
        </button>
        <h1 className="text-2xl font-medium text-white/80">منتج جديد</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic info */}
        <div className="border border-gold/15 p-6">
          <h2 className="text-sm tracking-widest text-white/50 mb-5 pb-3 border-b border-gold/10">المعلومات الأساسية</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="الاسم بالعربية *" value={form.nameAr} onChange={e => set('nameAr', e.target.value)} placeholder="عطر الليل الذهبي" required />
            <Input label="الاسم بالإنجليزية" value={form.nameEn} onChange={e => set('nameEn', e.target.value)} placeholder="Golden Night Perfume" />
            <div className="md:col-span-2">
              <label className="block text-xs tracking-widest text-gold/80 mb-2">الوصف المختصر</label>
              <input value={form.shortDescAr} onChange={e => set('shortDescAr', e.target.value)} className="input-luxury w-full" placeholder="وصف مختصر يظهر في قائمة المنتجات" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs tracking-widest text-gold/80 mb-2">الوصف التفصيلي</label>
              <textarea value={form.descriptionAr} onChange={e => set('descriptionAr', e.target.value)} rows={4} className="input-luxury w-full resize-none" placeholder="وصف تفصيلي شامل للمنتج..." />
            </div>
            <div>
              <label className="block text-xs tracking-widest text-gold/80 mb-2">الفئة *</label>
              <select value={form.categoryId} onChange={e => set('categoryId', e.target.value)} className="input-luxury w-full" required>
                <option value="">اختاري الفئة</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.nameAr}</option>)}
              </select>
            </div>
            <Input label="الماركة" value={form.brand} onChange={e => set('brand', e.target.value)} placeholder="سحر" />
          </div>
        </div>

        {/* Pricing */}
        <div className="border border-gold/15 p-6">
          <h2 className="text-sm tracking-widest text-white/50 mb-5 pb-3 border-b border-gold/10">التسعير والمخزون</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Input label="السعر *" type="number" step="0.01" value={form.price} onChange={e => set('price', e.target.value)} placeholder="0.00" required />
            <Input label="السعر قبل الخصم" type="number" step="0.01" value={form.comparePrice} onChange={e => set('comparePrice', e.target.value)} placeholder="0.00" />
            <Input label="سعر التكلفة" type="number" step="0.01" value={form.costPrice} onChange={e => set('costPrice', e.target.value)} placeholder="0.00" />
            <Input label="رمز SKU" value={form.sku} onChange={e => set('sku', e.target.value)} placeholder="PRF-001" />
            <Input label="الكمية في المخزون" type="number" value={form.stock} onChange={e => set('stock', e.target.value)} />
            <Input label="تنبيه المخزون المنخفض" type="number" value={form.lowStockAlert} onChange={e => set('lowStockAlert', e.target.value)} />
          </div>
        </div>

        {/* Images */}
        <div className="border border-gold/15 p-6">
          <h2 className="text-sm tracking-widest text-white/50 mb-5 pb-3 border-b border-gold/10">الصور</h2>
          {form.images.map((img, i) => (
            <div key={i} className="flex gap-3 mb-3">
              <Input value={img.url} onChange={e => {
                const imgs = [...form.images]; imgs[i] = { ...imgs[i], url: e.target.value }; set('images', imgs)
              }} placeholder="رابط الصورة https://..." className="flex-1" />
              <button type="button" onClick={() => set('images', form.images.filter((_, j) => j !== i))} className="text-red-400/60 hover:text-red-400 px-3 border border-red-500/10 hover:border-red-500/30 transition-all text-sm">✕</button>
            </div>
          ))}
          <button type="button" onClick={() => set('images', [...form.images, { url: '', isPrimary: false }])}
            className="text-xs text-gold/60 hover:text-gold border border-gold/20 px-4 py-2 transition-all">+ إضافة صورة</button>
        </div>

        {/* Variants */}
        <div className="border border-gold/15 p-6">
          <h2 className="text-sm tracking-widest text-white/50 mb-5 pb-3 border-b border-gold/10">الأحجام / المتغيرات</h2>
          {form.variants.map((v, i) => (
            <div key={i} className="grid grid-cols-3 gap-3 mb-3">
              <input value={v.nameAr} onChange={e => { const vs = [...form.variants]; vs[i] = { ...vs[i], nameAr: e.target.value }; set('variants', vs) }} placeholder="50 مل" className="input-luxury" />
              <input value={v.price} onChange={e => { const vs = [...form.variants]; vs[i] = { ...vs[i], price: e.target.value }; set('variants', vs) }} type="number" placeholder="السعر" className="input-luxury" />
              <div className="flex gap-2">
                <input value={v.stock} onChange={e => { const vs = [...form.variants]; vs[i] = { ...vs[i], stock: e.target.value }; set('variants', vs) }} type="number" placeholder="الكمية" className="input-luxury flex-1" />
                <button type="button" onClick={() => set('variants', form.variants.filter((_, j) => j !== i))} className="text-red-400/60 hover:text-red-400 px-3 border border-red-500/10 hover:border-red-500/30 text-sm">✕</button>
              </div>
            </div>
          ))}
          <button type="button" onClick={() => set('variants', [...form.variants, { nameAr: '', price: '', stock: '0' }])}
            className="text-xs text-gold/60 hover:text-gold border border-gold/20 px-4 py-2 transition-all">+ إضافة حجم</button>
        </div>

        {/* Tags & Flags */}
        <div className="border border-gold/15 p-6">
          <h2 className="text-sm tracking-widest text-white/50 mb-5 pb-3 border-b border-gold/10">التصنيفات والعلامات</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            {[
              { key: 'isActive', label: 'منتج نشط' },
              { key: 'isFeatured', label: 'مميز' },
              { key: 'isNew', label: 'جديد' },
              { key: 'isBestseller', label: 'الأكثر مبيعاً' },
            ].map(f => (
              <label key={f.key} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form[f.key as keyof typeof form] as boolean} onChange={e => set(f.key, e.target.checked)} className="accent-gold" />
                <span className="text-xs text-white/60">{f.label}</span>
              </label>
            ))}
          </div>
          <Input label="الكلمات المفتاحية (مفصولة بفاصلة)" value={form.tags} onChange={e => set('tags', e.target.value)} placeholder="عود، مسك، فاخر" />
        </div>

        <div className="flex gap-4">
          <Button type="submit" variant="primary" size="lg" loading={loading}>حفظ المنتج</Button>
          <Button type="button" variant="outline" size="lg" onClick={() => router.back()}>إلغاء</Button>
        </div>
      </form>
    </div>
  )
}
