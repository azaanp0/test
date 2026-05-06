'use client'
import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'
import type { Category } from '@/types'

export default function EditProductPage() {
  const router = useRouter()
  const params = useParams()
  const slug = params.slug as string
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState<Record<string, unknown>>({})

  useEffect(() => {
    Promise.all([
      fetch(`/api/products/${slug}`).then(r => r.json()),
      fetch('/api/categories').then(r => r.json()),
    ]).then(([product, cats]) => {
      setCategories(cats)
      setForm({
        nameAr: product.nameAr ?? '',
        nameEn: product.nameEn ?? '',
        descriptionAr: product.descriptionAr ?? '',
        shortDescAr: product.shortDescAr ?? '',
        price: String(product.price ?? ''),
        comparePrice: product.comparePrice ? String(product.comparePrice) : '',
        costPrice: product.costPrice ? String(product.costPrice) : '',
        sku: product.sku ?? '',
        categoryId: product.categoryId ?? '',
        brand: product.brand ?? '',
        stock: String(product.stock ?? 0),
        lowStockAlert: String(product.lowStockAlert ?? 5),
        isActive: product.isActive ?? true,
        isFeatured: product.isFeatured ?? false,
        isNew: product.isNew ?? false,
        isBestseller: product.isBestseller ?? false,
        tags: (product.tags ?? []).join(', '),
      })
    }).finally(() => setLoading(false))
  }, [slug])

  const set = (k: string, v: unknown) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const body = {
        ...form,
        price: parseFloat(form.price as string),
        comparePrice: form.comparePrice ? parseFloat(form.comparePrice as string) : null,
        costPrice: form.costPrice ? parseFloat(form.costPrice as string) : null,
        stock: parseInt(form.stock as string),
        lowStockAlert: parseInt(form.lowStockAlert as string),
        tags: (form.tags as string).split(',').map((t: string) => t.trim()).filter(Boolean),
      }
      const res = await fetch(`/api/products/${slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) throw new Error((await res.json()).error)
      toast.success('تم تحديث المنتج بنجاح')
      router.push('/admin/products')
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'حدث خطأ')
    } finally { setSaving(false) }
  }

  if (loading) return <div className="p-8 flex items-center justify-center"><div className="w-8 h-8 border border-gold/30 border-t-gold rounded-full animate-spin" /></div>

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => router.back()} className="text-white/40 hover:text-gold transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" d="M15 19l-7-7 7-7"/></svg>
        </button>
        <h1 className="text-2xl font-medium text-white/80">تعديل المنتج</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="border border-gold/15 p-6">
          <h2 className="text-sm tracking-widest text-white/50 mb-5 pb-3 border-b border-gold/10">المعلومات الأساسية</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="الاسم بالعربية *" value={form.nameAr as string} onChange={e => set('nameAr', e.target.value)} required />
            <Input label="الاسم بالإنجليزية" value={form.nameEn as string} onChange={e => set('nameEn', e.target.value)} />
            <div className="md:col-span-2">
              <label className="block text-xs tracking-widest text-gold/80 mb-2">الوصف المختصر</label>
              <input value={form.shortDescAr as string} onChange={e => set('shortDescAr', e.target.value)} className="input-luxury w-full" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs tracking-widest text-gold/80 mb-2">الوصف التفصيلي</label>
              <textarea value={form.descriptionAr as string} onChange={e => set('descriptionAr', e.target.value)} rows={4} className="input-luxury w-full resize-none" />
            </div>
            <div>
              <label className="block text-xs tracking-widest text-gold/80 mb-2">الفئة *</label>
              <select value={form.categoryId as string} onChange={e => set('categoryId', e.target.value)} className="input-luxury w-full" required>
                {categories.map(c => <option key={c.id} value={c.id}>{c.nameAr}</option>)}
              </select>
            </div>
            <Input label="الماركة" value={form.brand as string} onChange={e => set('brand', e.target.value)} />
          </div>
        </div>

        <div className="border border-gold/15 p-6">
          <h2 className="text-sm tracking-widest text-white/50 mb-5 pb-3 border-b border-gold/10">التسعير والمخزون</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Input label="السعر *" type="number" step="0.01" value={form.price as string} onChange={e => set('price', e.target.value)} required />
            <Input label="السعر قبل الخصم" type="number" step="0.01" value={form.comparePrice as string} onChange={e => set('comparePrice', e.target.value)} />
            <Input label="الكمية" type="number" value={form.stock as string} onChange={e => set('stock', e.target.value)} />
            <Input label="SKU" value={form.sku as string} onChange={e => set('sku', e.target.value)} />
          </div>
        </div>

        <div className="border border-gold/15 p-6">
          <h2 className="text-sm tracking-widest text-white/50 mb-5 pb-3 border-b border-gold/10">الإعدادات</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            {[
              { key: 'isActive', label: 'نشط' },
              { key: 'isFeatured', label: 'مميز' },
              { key: 'isNew', label: 'جديد' },
              { key: 'isBestseller', label: 'الأكثر مبيعاً' },
            ].map(f => (
              <label key={f.key} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form[f.key] as boolean} onChange={e => set(f.key, e.target.checked)} className="accent-gold" />
                <span className="text-xs text-white/60">{f.label}</span>
              </label>
            ))}
          </div>
          <Input label="الكلمات المفتاحية (مفصولة بفاصلة)" value={form.tags as string} onChange={e => set('tags', e.target.value)} />
        </div>

        <div className="flex gap-4">
          <Button type="submit" variant="primary" size="lg" loading={saving}>حفظ التغييرات</Button>
          <Button type="button" variant="outline" size="lg" onClick={() => router.back()}>إلغاء</Button>
        </div>
      </form>
    </div>
  )
}
