'use client'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1200))
    setSending(false)
    toast.success('تم إرسال رسالتكِ بنجاح، سنتواصل معكِ قريباً')
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-6 md:px-12 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[11px] tracking-[8px] text-gold mb-3">CONTACT US</p>
          <h1 className="font-serif text-5xl italic text-white mb-3">تواصلي معنا</h1>
          <p className="text-sm text-white/40">نحن هنا دائماً لمساعدتكِ</p>
          <div className="w-12 h-px bg-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info */}
          <div className="space-y-6">
            {[
              { icon: '📧', title: 'البريد الإلكتروني', value: 'info@sahr.sa' },
              { icon: '📞', title: 'رقم الهاتف', value: '+966-11-000-0000' },
              { icon: '📍', title: 'العنوان', value: 'الرياض، المملكة العربية السعودية' },
              { icon: '🕐', title: 'ساعات العمل', value: 'السبت - الخميس: 9ص - 9م' },
            ].map(item => (
              <div key={item.title} className="flex gap-4 items-start p-5 border border-gold/10 hover:border-gold/25 transition-all">
                <span className="text-2xl shrink-0">{item.icon}</span>
                <div>
                  <p className="text-xs tracking-widest text-gold/60 mb-1">{item.title}</p>
                  <p className="text-sm text-white/70">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="border border-gold/15 p-8 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs tracking-widest text-gold/80 mb-2">الاسم *</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required className="input-luxury w-full" placeholder="نورة الأحمدي" />
              </div>
              <div>
                <label className="block text-xs tracking-widest text-gold/80 mb-2">الهاتف</label>
                <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="input-luxury w-full" placeholder="05xxxxxxxx" />
              </div>
            </div>
            <div>
              <label className="block text-xs tracking-widest text-gold/80 mb-2">البريد الإلكتروني *</label>
              <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required className="input-luxury w-full" placeholder="example@email.com" />
            </div>
            <div>
              <label className="block text-xs tracking-widest text-gold/80 mb-2">الموضوع *</label>
              <input value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} required className="input-luxury w-full" placeholder="كيف نستطيع مساعدتكِ؟" />
            </div>
            <div>
              <label className="block text-xs tracking-widest text-gold/80 mb-2">رسالتكِ *</label>
              <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} required rows={5} className="input-luxury w-full resize-none" placeholder="اكتبي رسالتكِ هنا..." />
            </div>
            <button type="submit" disabled={sending}
              className="w-full py-4 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors disabled:opacity-60">
              {sending ? 'جاري الإرسال...' : 'إرسال الرسالة'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
