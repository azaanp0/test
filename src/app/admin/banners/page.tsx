'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import type { Banner } from '@/types'

export default function AdminBannersPage() {
  const [banners, setBanners] = useState<Banner[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    titleAr: '', subtitleAr: '', image: '', imageMobile: '',
    link: '', buttonText: '', placement: 'HERO', sortOrder: '0', isActive: true,
  })

  const load = async () => {
    setLoading(true)
    const res = await fetch('/api/banners?placement=HERO')
    if (res.ok) setBanners(await res.json())
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  const handleSave = async () => {
    if (!form.image) return
    setSaving(true)
    try {
      await fetch('/api/banners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, sortOrder: parseInt(form.sortOrder) }),
      })
      setShowForm(false)
      setForm({ titleAr: '', subtitleAr: '', image: '', imageMobile: '', link: '', buttonText: '', placement: 'HERO', sortOrder: '0', isActive: true })
      load()
    } finally { setSaving(false) }
  }

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[10px] tracking-[4px] text-gold/60 mb-1">MANAGEMENT</p>
          <h1 className="text-2xl font-medium text-white/80">البانرات</h1>
        </div>
        <button onClick={() => setShowForm(true)} className="px-5 py-2.5 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors">
          + بانر جديد
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1,2].map(i => <div key={i} className="skeleton aspect-video" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {banners.map(b => (
            <div key={b.id} className="border border-gold/15 overflow-hidden group">
              <div className="relative aspect-video bg-dark-100">
                <Image src={b.image} alt={b.titleAr ?? ''} fill className="object-cover" />
                <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-3">
                  <button className="text-[10px] border border-gold/40 text-gold px-3 py-1.5 hover:bg-gold hover:text-dark transition-all">تعديل</button>
                  <button className="text-[10px] border border-red-500/40 text-red-400 px-3 py-1.5 hover:bg-red-500 hover:text-white transition-all">حذف</button>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-white/80">{b.titleAr ?? '—'}</p>
                  <span className={`text-[10px] border px-2 py-0.5 ${b.isActive ? 'border-green-500/30 text-green-400' : 'border-red-500/30 text-red-400'}`}>
                    {b.isActive ? 'نشط' : 'متوقف'}
                  </span>
                </div>
                <p className="text-xs text-white/30">{b.subtitleAr ?? ''}</p>
                {b.link && <p className="text-[10px] text-gold/50 mt-1 truncate">{b.link}</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-[9000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="relative z-10 bg-dark-50 border border-gold/20 w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto animate-scale-in">
            <h2 className="text-lg font-medium text-white/80 mb-5">بانر جديد</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs tracking-widest text-gold/80 mb-2">العنوان الرئيسي</label>
                <input value={form.titleAr} onChange={e => setForm(f => ({ ...f, titleAr: e.target.value }))} className="input-luxury w-full" placeholder="مجموعة سحر الفاخرة" />
              </div>
              <div>
                <label className="block text-xs tracking-widest text-gold/80 mb-2">العنوان الفرعي</label>
                <input value={form.subtitleAr} onChange={e => setForm(f => ({ ...f, subtitleAr: e.target.value }))} className="input-luxury w-full" placeholder="اكتشفي عالم الأناقة" />
              </div>
              <div>
                <label className="block text-xs tracking-widest text-gold/80 mb-2">رابط صورة الديسكتوب *</label>
                <input value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} className="input-luxury w-full" placeholder="https://..." />
              </div>
              <div>
                <label className="block text-xs tracking-widest text-gold/80 mb-2">رابط صورة الموبايل</label>
                <input value={form.imageMobile} onChange={e => setForm(f => ({ ...f, imageMobile: e.target.value }))} className="input-luxury w-full" placeholder="https://..." />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">الرابط</label>
                  <input value={form.link} onChange={e => setForm(f => ({ ...f, link: e.target.value }))} className="input-luxury w-full" placeholder="/categories/otour" />
                </div>
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">نص الزر</label>
                  <input value={form.buttonText} onChange={e => setForm(f => ({ ...f, buttonText: e.target.value }))} className="input-luxury w-full" placeholder="تسوقي الآن" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">الموضع</label>
                  <select value={form.placement} onChange={e => setForm(f => ({ ...f, placement: e.target.value }))} className="input-luxury w-full">
                    <option value="HERO">Hero الرئيسي</option>
                    <option value="CATEGORY">الفئات</option>
                    <option value="POPUP">Popup</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">الترتيب</label>
                  <input value={form.sortOrder} onChange={e => setForm(f => ({ ...f, sortOrder: e.target.value }))} type="number" className="input-luxury w-full" />
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isActive} onChange={e => setForm(f => ({ ...f, isActive: e.target.checked }))} className="accent-gold" />
                <span className="text-xs text-white/60">بانر نشط</span>
              </label>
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
