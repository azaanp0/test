'use client'
import { useEffect, useState } from 'react'
import { formatDate } from '@/lib/utils'
import type { Coupon } from '@/types'

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ code: '', nameAr: '', type: 'PERCENTAGE', value: '', minOrderAmount: '', maxUses: '', isActive: true, expiresAt: '' })
  const [saving, setSaving] = useState(false)

  const load = async () => {
    setLoading(true)
    const res = await fetch('/api/admin/coupons')
    if (res.ok) setCoupons(await res.json())
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/coupons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          value: parseFloat(form.value),
          minOrderAmount: form.minOrderAmount ? parseFloat(form.minOrderAmount) : null,
          maxUses: form.maxUses ? parseInt(form.maxUses) : null,
          expiresAt: form.expiresAt || null,
        }),
      })
      if (res.ok) { setShowForm(false); setForm({ code: '', nameAr: '', type: 'PERCENTAGE', value: '', minOrderAmount: '', maxUses: '', isActive: true, expiresAt: '' }); load() }
    } finally { setSaving(false) }
  }

  const TYPE_LABELS: Record<string, string> = { PERCENTAGE: 'نسبة مئوية', FIXED: 'مبلغ ثابت', FREE_SHIPPING: 'شحن مجاني' }

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[10px] tracking-[4px] text-gold/60 mb-1">MANAGEMENT</p>
          <h1 className="text-2xl font-medium text-white/80">الكوبونات</h1>
        </div>
        <button onClick={() => setShowForm(true)} className="px-5 py-2.5 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors">
          + كوبون جديد
        </button>
      </div>

      <div className="border border-gold/15 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gold/10 bg-dark-100">
              {['الكود', 'الاسم', 'النوع', 'القيمة', 'الاستخدام', 'الانتهاء', 'الحالة'].map(h => (
                <th key={h} className="text-right px-4 py-3 text-[10px] tracking-widest text-white/30 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? <tr><td colSpan={7} className="text-center py-8 text-white/30 text-sm">جاري التحميل...</td></tr>
            : coupons.map(c => (
              <tr key={c.id} className="border-b border-gold/5 hover:bg-white/2 transition-colors">
                <td className="px-4 py-3"><span className="font-mono text-sm text-gold tracking-widest">{c.code}</span></td>
                <td className="px-4 py-3 text-xs text-white/60">{c.nameAr}</td>
                <td className="px-4 py-3 text-xs text-white/40">{TYPE_LABELS[c.type]}</td>
                <td className="px-4 py-3 text-sm text-gold font-medium">
                  {c.type === 'PERCENTAGE' ? `${c.value}%` : c.type === 'FIXED' ? `${c.value} ر.س` : 'شحن مجاني'}
                </td>
                <td className="px-4 py-3 text-xs text-white/40">{c.usedCount}{c.maxUses ? ` / ${c.maxUses}` : ''}</td>
                <td className="px-4 py-3 text-xs text-white/30">{c.expiresAt ? formatDate(c.expiresAt) : '—'}</td>
                <td className="px-4 py-3">
                  <span className={`text-[10px] border px-2 py-0.5 ${c.isActive ? 'border-green-500/30 text-green-400' : 'border-red-500/30 text-red-400'}`}>
                    {c.isActive ? 'نشط' : 'متوقف'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add form modal */}
      {showForm && (
        <div className="fixed inset-0 z-[9000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="relative z-10 bg-dark-50 border border-gold/20 w-full max-w-lg p-6 animate-scale-in">
            <h2 className="text-lg font-medium text-white/80 mb-5">كوبون جديد</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">كود الخصم</label>
                  <input value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value.toUpperCase() }))} className="input-luxury w-full font-mono" placeholder="SAHR20" />
                </div>
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">الاسم</label>
                  <input value={form.nameAr} onChange={e => setForm(f => ({ ...f, nameAr: e.target.value }))} className="input-luxury w-full" placeholder="خصم 20% للكل" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">النوع</label>
                  <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="input-luxury w-full">
                    <option value="PERCENTAGE">نسبة مئوية %</option>
                    <option value="FIXED">مبلغ ثابت ر.س</option>
                    <option value="FREE_SHIPPING">شحن مجاني</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">القيمة</label>
                  <input value={form.value} onChange={e => setForm(f => ({ ...f, value: e.target.value }))} type="number" className="input-luxury w-full" placeholder="20" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">حد أدنى للطلب</label>
                  <input value={form.minOrderAmount} onChange={e => setForm(f => ({ ...f, minOrderAmount: e.target.value }))} type="number" className="input-luxury w-full" placeholder="اختياري" />
                </div>
                <div>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">حد أقصى للاستخدام</label>
                  <input value={form.maxUses} onChange={e => setForm(f => ({ ...f, maxUses: e.target.value }))} type="number" className="input-luxury w-full" placeholder="غير محدود" />
                </div>
              </div>
              <div>
                <label className="block text-xs tracking-widest text-gold/80 mb-2">تاريخ الانتهاء</label>
                <input value={form.expiresAt} onChange={e => setForm(f => ({ ...f, expiresAt: e.target.value }))} type="date" className="input-luxury w-full" />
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
