'use client'
import { useEffect, useState } from 'react'
import type { Category } from '@/types'

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    nameAr: '', nameEn: '', description: '', icon: '',
    image: '', sortOrder: '0', isActive: true, isFeatured: false,
  })

  const load = async () => {
    setLoading(true)
    const res = await fetch('/api/categories?withCount=true')
    if (res.ok) setCategories(await res.json())
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  const handleSave = async () => {
    if (!form.nameAr || !form.nameEn) return
    setSaving(true)
    try {
      const slug = form.nameEn.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
      await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, slug, sortOrder: parseInt(form.sortOrder) }),
      })
      setShowForm(false)
      setForm({ nameAr: '', nameEn: '', description: '', icon: '', image: '', sortOrder: '0', isActive: true, isFeatured: false })
      load()
    } finally { setSaving(false) }
  }

  const toggleActive = async (id: string, isActive: boolean) => {
    await fetch(`/api/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !isActive }),
    })
    load()
  }

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[10px] tracking-[4px] text-gold/60 mb-1">MANAGEMENT</p>
          <h1 className="text-2xl font-medium text-white/80">الفئات</h1>
        </div>
        <button onClick={() => setShowForm(true)}
          className="px-5 py-2.5 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors">
          + فئة جديدة
        </button>
      </div>

      <div className="border border-gold/15 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gold/10 bg-dark-100">
              {['الفئة', 'الاسم الإنجليزي', 'المنتجات', 'الترتيب', 'مميزة', 'الحالة', 'إجراء'].map(h => (
                <th key={h} className="text-right px-4 py-3 text-[10px] tracking-widest text-white/30 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? Array.from({ length: 4 }).map((_, i) => (
              <tr key={i} className="border-b border-gold/5">
                {[1,2,3,4,5,6,7].map(j => <td key={j} className="px-4 py-4"><div className="skeleton h-4" /></td>)}
              </tr>
            )) : categories.map(c => (
              <tr key={c.id} className="border-b border-gold/5 hover:bg-white/2 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {c.icon && <span className="text-xl">{c.icon}</span>}
                    <span className="text-sm text-white/80 font-medium">{c.nameAr}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-white/40">{c.nameEn}</td>
                <td className="px-4 py-3 text-sm text-gold font-medium">{c._count?.products ?? 0}</td>
                <td className="px-4 py-3 text-xs text-white/40">{c.sortOrder}</td>
                <td className="px-4 py-3">
                  <span className={`text-[10px] border px-2 py-0.5 ${c.isFeatured ? 'border-gold/30 text-gold' : 'border-white/10 text-white/20'}`}>
                    {c.isFeatured ? 'مميزة' : '—'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => toggleActive(c.id, c.isActive)}
                    className={`text-[10px] tracking-widest border px-2 py-0.5 transition-all ${c.isActive ? 'border-green-500/30 text-green-400 bg-green-500/5 hover:bg-green-500/10' : 'border-red-500/30 text-red-400 bg-red-500/5 hover:bg-red-500/10'}`}>
                    {c.isActive ? 'نشطة' : 'مخفية'}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <button className="text-[10px] text-gold/60 hover:text-gold border border-gold/20 px-2 py-1 hover:border-gold/50 transition-all">
                    تعديل
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[9000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="relative z-10 bg-dark-50 border border-gold/20 w-full max-w-lg p-6 animate-scale-in">
            <h2 className="text-lg font-medium text-white/80 mb-5">فئة جديدة</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">الاسم بالعربية *</label>
                  <input value={form.nameAr} onChange={e => setForm(f => ({ ...f, nameAr: e.target.value }))} className="input-luxury w-full" placeholder="عطور" />
                </div>
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">الاسم بالإنجليزية *</label>
                  <input value={form.nameEn} onChange={e => setForm(f => ({ ...f, nameEn: e.target.value }))} className="input-luxury w-full" placeholder="Perfumes" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">الأيقونة (emoji)</label>
                  <input value={form.icon} onChange={e => setForm(f => ({ ...f, icon: e.target.value }))} className="input-luxury w-full" placeholder="🫙" />
                </div>
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">الترتيب</label>
                  <input value={form.sortOrder} onChange={e => setForm(f => ({ ...f, sortOrder: e.target.value }))} type="number" className="input-luxury w-full" />
                </div>
              </div>
              <div>
                <label className="block text-xs tracking-widest text-gold/80 mb-2">رابط الصورة</label>
                <input value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} className="input-luxury w-full" placeholder="https://..." />
              </div>
              <div className="flex gap-5">
                {[{ key: 'isActive', label: 'فئة نشطة' }, { key: 'isFeatured', label: 'مميزة في الرئيسية' }].map(fl => (
                  <label key={fl.key} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form[fl.key as keyof typeof form] as boolean} onChange={e => setForm(f => ({ ...f, [fl.key]: e.target.checked }))} className="accent-gold" />
                    <span className="text-xs text-white/60">{fl.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleSave} disabled={saving} className="flex-1 py-3 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors disabled:opacity-60">
                {saving ? '...' : 'حفظ'}
              </button>
              <button onClick={() => setShowForm(false)} className="flex-1 py-3 border border-gold/20 text-white/50 text-xs hover:border-gold/50 transition-colors">إلغاء</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
