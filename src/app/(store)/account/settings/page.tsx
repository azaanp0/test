'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import toast from 'react-hot-toast'

export default function AccountSettingsPage() {
  const { data: session, status, update } = useSession()
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', password: '', confirmPassword: '' })

  useEffect(() => {
    if (status === 'unauthenticated') { router.push('/login'); return }
    if (session?.user) {
      setForm(f => ({ ...f, name: session.user.name ?? '' }))
    }
  }, [session, status])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.password && form.password !== form.confirmPassword) {
      toast.error('كلمات المرور غير متطابقة')
      return
    }
    setSaving(true)
    try {
      const body: Record<string, string> = {}
      if (form.name) body.name = form.name
      if (form.phone) body.phone = form.phone
      if (form.password) body.password = form.password

      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!res.ok) throw new Error((await res.json()).error)
      await update({ name: form.name })
      toast.success('تم حفظ التغييرات بنجاح')
      setForm(f => ({ ...f, password: '', confirmPassword: '' }))
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'حدث خطأ')
    } finally { setSaving(false) }
  }

  if (status === 'loading') return (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <div className="w-8 h-8 border border-gold/30 border-t-gold rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-lg mx-auto px-6 md:px-12 py-8">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => router.push('/account')} className="text-white/40 hover:text-gold transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <h1 className="font-serif text-3xl italic text-gold">الإعدادات</h1>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          {/* Profile section */}
          <div className="border border-gold/15 p-6">
            <h2 className="text-sm tracking-widest text-white/50 mb-5 pb-3 border-b border-gold/10">
              المعلومات الشخصية
            </h2>
            <div className="space-y-4">
              <Input
                label="الاسم الكامل"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="نورة الأحمدي"
              />
              <div>
                <label className="block text-xs tracking-widest text-gold/80 mb-2">البريد الإلكتروني</label>
                <input
                  value={session?.user?.email ?? ''}
                  disabled
                  className="input-luxury w-full opacity-50 cursor-not-allowed"
                />
                <p className="mt-1.5 text-xs text-white/20">لا يمكن تغيير البريد الإلكتروني</p>
              </div>
              <Input
                label="رقم الهاتف"
                type="tel"
                value={form.phone}
                onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                placeholder="05xxxxxxxx"
              />
            </div>
          </div>

          {/* Password section */}
          <div className="border border-gold/15 p-6">
            <h2 className="text-sm tracking-widest text-white/50 mb-5 pb-3 border-b border-gold/10">
              تغيير كلمة المرور
            </h2>
            <div className="space-y-4">
              <Input
                label="كلمة المرور الجديدة"
                type="password"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                placeholder="••••••••"
                hint="اتركيه فارغاً إن لم تريدي التغيير (8 أحرف على الأقل)"
              />
              {form.password && (
                <Input
                  label="تأكيد كلمة المرور"
                  type="password"
                  value={form.confirmPassword}
                  onChange={e => setForm(f => ({ ...f, confirmPassword: e.target.value }))}
                  placeholder="••••••••"
                  error={form.confirmPassword && form.password !== form.confirmPassword ? 'كلمات المرور غير متطابقة' : undefined}
                />
              )}
            </div>
          </div>

          <Button type="submit" variant="primary" fullWidth size="lg" loading={saving}>
            حفظ التغييرات
          </Button>
        </form>

        {/* Danger zone */}
        <div className="mt-8 border border-red-500/15 p-6">
          <h2 className="text-sm tracking-widest text-red-400/70 mb-3 pb-3 border-b border-red-500/10">
            منطقة الخطر
          </h2>
          <p className="text-xs text-white/30 mb-4">
            حذف الحساب سيؤدي إلى فقدان جميع بياناتكِ وسجل طلباتكِ بشكل نهائي ولا يمكن التراجع عنه.
          </p>
          <button className="text-xs text-red-400/60 border border-red-500/15 px-4 py-2 hover:border-red-500/40 hover:text-red-400 transition-all tracking-widest">
            حذف الحساب نهائياً
          </button>
        </div>
      </div>
    </div>
  )
}
