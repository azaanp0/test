'use client'
import { useState } from 'react'
import toast from 'react-hot-toast'

const SETTINGS_SECTIONS = [
  {
    title: 'إعدادات المتجر',
    fields: [
      { key: 'store_name', label: 'اسم المتجر', value: 'سحر', type: 'text' },
      { key: 'store_email', label: 'البريد الإلكتروني', value: 'info@sahr.sa', type: 'email' },
      { key: 'store_phone', label: 'رقم الهاتف', value: '+966-11-000-0000', type: 'tel' },
    ],
  },
  {
    title: 'إعدادات الشحن والضرائب',
    fields: [
      { key: 'shipping_free_threshold', label: 'حد الشحن المجاني (ر.س)', value: '200', type: 'number' },
      { key: 'shipping_cost', label: 'تكلفة الشحن الافتراضية (ر.س)', value: '25', type: 'number' },
      { key: 'tax_rate', label: 'نسبة الضريبة (%)', value: '15', type: 'number' },
    ],
  },
  {
    title: 'إعدادات العملة',
    fields: [
      { key: 'currency', label: 'رمز العملة', value: 'SAR', type: 'text' },
      { key: 'currency_symbol', label: 'رمز العملة المعروض', value: 'ر.س', type: 'text' },
    ],
  },
]

export default function AdminSettingsPage() {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {}
    SETTINGS_SECTIONS.forEach(s => s.fields.forEach(f => { init[f.key] = f.value }))
    return init
  })
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    setSaving(false)
    toast.success('تم حفظ الإعدادات بنجاح')
  }

  return (
    <div className="p-6 md:p-8 max-w-2xl">
      <div className="mb-8">
        <p className="text-[10px] tracking-[4px] text-gold/60 mb-1">CONFIGURATION</p>
        <h1 className="text-2xl font-medium text-white/80">إعدادات المتجر</h1>
      </div>

      <div className="space-y-6">
        {SETTINGS_SECTIONS.map(section => (
          <div key={section.title} className="border border-gold/15 p-6">
            <h2 className="text-sm tracking-widest text-white/50 mb-5 pb-3 border-b border-gold/10">{section.title}</h2>
            <div className="space-y-4">
              {section.fields.map(f => (
                <div key={f.key}>
                  <label className="block text-xs tracking-widest text-gold/80 mb-2">{f.label}</label>
                  <input
                    type={f.type}
                    value={values[f.key] ?? f.value}
                    onChange={e => setValues(v => ({ ...v, [f.key]: e.target.value }))}
                    className="input-luxury w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Info card */}
        <div className="border border-gold/10 p-5 bg-dark-50">
          <p className="text-xs text-gold/70 tracking-widest mb-3">بيانات الاعتماد الافتراضية</p>
          <div className="space-y-1.5 text-xs text-white/40">
            <p>المدير: <span className="text-white/60">admin@sahr.sa</span> / <span className="text-white/60">Admin@Sahr2024!</span></p>
            <p>عميل تجريبي: <span className="text-white/60">noura@example.com</span> / <span className="text-white/60">Customer@123</span></p>
          </div>
        </div>

        <button onClick={handleSave} disabled={saving}
          className="px-8 py-3.5 bg-gold text-dark text-xs tracking-widest font-medium hover:bg-gold/90 transition-colors disabled:opacity-60">
          {saving ? 'جاري الحفظ...' : 'حفظ الإعدادات'}
        </button>
      </div>
    </div>
  )
}
