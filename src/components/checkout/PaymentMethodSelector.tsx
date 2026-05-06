'use client'
import { cn } from '@/lib/utils'
import type { PaymentMethod } from '@/types'

const METHODS: { id: PaymentMethod; label: string; icon: string }[] = [
  { id: 'CASH_ON_DELIVERY', label: 'الدفع عند الاستلام', icon: '💵' },
  { id: 'BANK_TRANSFER', label: 'تحويل بنكي', icon: '🏦' },
  { id: 'CREDIT_CARD', label: 'Visa / Mastercard', icon: '💳' },
  { id: 'APPLE_PAY', label: 'Apple Pay', icon: '🍎' },
  { id: 'GOOGLE_PAY', label: 'Google Pay', icon: '🔵' },
]

interface PaymentMethodSelectorProps {
  value: PaymentMethod
  onChange: (method: PaymentMethod) => void
}

export default function PaymentMethodSelector({ value, onChange }: PaymentMethodSelectorProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {METHODS.map(m => (
          <button
            key={m.id}
            type="button"
            onClick={() => onChange(m.id)}
            className={cn(
              'p-4 border text-center transition-all',
              value === m.id ? 'border-gold bg-gold/5' : 'border-gold/15 hover:border-gold/40'
            )}
          >
            <div className="text-2xl mb-2">{m.icon}</div>
            <div className={cn('text-xs tracking-wide', value === m.id ? 'text-gold' : 'text-white/40')}>
              {m.label}
            </div>
          </button>
        ))}
      </div>

      {value === 'CREDIT_CARD' && (
        <div className="space-y-3 border border-gold/15 p-4 animate-fade-up">
          <div>
            <label className="block text-xs tracking-widest text-gold/80 mb-2">رقم البطاقة</label>
            <input placeholder="**** **** **** ****" maxLength={19} className="input-luxury w-full" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs tracking-widest text-gold/80 mb-2">تاريخ الانتهاء</label>
              <input placeholder="MM/YY" className="input-luxury w-full" maxLength={5} />
            </div>
            <div>
              <label className="block text-xs tracking-widest text-gold/80 mb-2">CVV</label>
              <input placeholder="***" className="input-luxury w-full" maxLength={4} />
            </div>
          </div>
        </div>
      )}

      {value === 'BANK_TRANSFER' && (
        <div className="bg-dark-100 border border-gold/10 p-4 animate-fade-up">
          <p className="text-xs tracking-widest text-gold mb-3">تفاصيل الحساب البنكي</p>
          <div className="text-xs text-white/50 space-y-1.5 leading-relaxed">
            <p>البنك: <span className="text-white/70">بنك الراجحي</span></p>
            <p>رقم الحساب: <span className="text-white/70 font-mono">SA12 8000 0000 6080 1016 7519</span></p>
            <p>اسم الحساب: <span className="text-white/70">سحر للعطور والجمال</span></p>
          </div>
        </div>
      )}
    </div>
  )
}
