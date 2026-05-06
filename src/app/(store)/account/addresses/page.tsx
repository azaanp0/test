'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import AddressCard from '@/components/account/AddressCard'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { CITIES_SA } from '@/lib/utils'
import toast from 'react-hot-toast'
import type { Address } from '@/types'

export default function AddressesPage() {
  const { status } = useSession()
  const router = useRouter()
  const [addresses, setAddresses] = useState<Address[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ fullName: '', phone: '', city: '', district: '', street: '', building: '', zipCode: '', isDefault: false })

  useEffect(() => {
    if (status === 'unauthenticated') { router.push('/login'); return }
    if (status === 'loading') return
    load()
  }, [status])

  const load = async () => {
    setLoading(true)
    const res = await fetch('/api/user/addresses')
    if (res.ok) setAddresses(await res.json())
    setLoading(false)
  }

  const handleSave = async () => {
    if (!form.fullName || !form.phone || !form.city || !form.street) {
      toast.error('يرجى ملء الحقول المطلوبة')
      return
    }
    setSaving(true)
    try {
      const res = await fetch('/api/user/addresses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setShowModal(false)
        setForm({ fullName: '', phone: '', city: '', district: '', street: '', building: '', zipCode: '', isDefault: false })
        load()
        toast.success('تم إضافة العنوان')
      }
    } finally { setSaving(false) }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('هل تريدين حذف هذا العنوان؟')) return
    await fetch(`/api/user/addresses/${id}`, { method: 'DELETE' })
    load()
    toast.success('تم حذف العنوان')
  }

  const handleSetDefault = async (id: string) => {
    await fetch(`/api/user/addresses/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isDefault: true }),
    })
    load()
  }

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-6 md:px-12 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-serif text-3xl italic text-gold">عناويني</h1>
          <button onClick={() => setShowModal(true)} className="text-xs border border-gold/30 text-gold px-4 py-2 hover:bg-gold hover:text-dark transition-all tracking-widest">
            + عنوان جديد
          </button>
        </div>

        {loading ? (
          <div className="space-y-4">{[1,2].map(i => <div key={i} className="skeleton h-28" />)}</div>
        ) : addresses.length === 0 ? (
          <div className="text-center py-16 border border-gold/10">
            <p className="text-white/30 mb-4">لا توجد عناوين محفوظة</p>
            <button onClick={() => setShowModal(true)} className="text-xs text-gold border border-gold/30 px-5 py-2.5 hover:bg-gold hover:text-dark transition-all tracking-widest">
              + أضيفي عنوان
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {addresses.map(addr => (
              <AddressCard key={addr.id} address={addr} onDelete={handleDelete} onSetDefault={handleSetDefault} />
            ))}
          </div>
        )}

        <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="عنوان جديد" size="md">
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Input label="الاسم الكامل *" value={form.fullName} onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))} placeholder="نورة الأحمدي" />
              <Input label="رقم الهاتف *" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="05xxxxxxxx" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs tracking-widest text-gold/80 mb-2">المدينة *</label>
                <select value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} className="input-luxury w-full">
                  <option value="">اختاري</option>
                  {CITIES_SA.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <Input label="الحي" value={form.district} onChange={e => setForm(f => ({ ...f, district: e.target.value }))} placeholder="حي النرجس" />
            </div>
            <Input label="الشارع والمبنى *" value={form.street} onChange={e => setForm(f => ({ ...f, street: e.target.value }))} placeholder="شارع الملك فهد، مبنى 12" />
            <div className="grid grid-cols-2 gap-3">
              <Input label="رقم المبنى" value={form.building} onChange={e => setForm(f => ({ ...f, building: e.target.value }))} />
              <Input label="الرمز البريدي" value={form.zipCode} onChange={e => setForm(f => ({ ...f, zipCode: e.target.value }))} />
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isDefault} onChange={e => setForm(f => ({ ...f, isDefault: e.target.checked }))} className="accent-gold" />
              <span className="text-xs text-white/60">تعيين كعنوان افتراضي</span>
            </label>
            <div className="flex gap-3 pt-2">
              <Button variant="primary" fullWidth onClick={handleSave} loading={saving}>حفظ</Button>
              <Button variant="outline" fullWidth onClick={() => setShowModal(false)}>إلغاء</Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  )
}
