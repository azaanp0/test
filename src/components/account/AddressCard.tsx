'use client'
import type { Address } from '@/types'

interface AddressCardProps {
  address: Address
  onEdit?: (address: Address) => void
  onDelete?: (id: string) => void
  onSetDefault?: (id: string) => void
}

export default function AddressCard({ address, onEdit, onDelete, onSetDefault }: AddressCardProps) {
  return (
    <div className="border border-gold/10 p-5 hover:border-gold/25 transition-all group relative">
      {address.isDefault && (
        <span className="absolute top-4 left-4 text-[10px] tracking-widest text-gold border border-gold/30 px-2 py-0.5 bg-gold/5">
          افتراضي
        </span>
      )}
      <p className="font-medium text-white/80 mb-1 mt-1">{address.fullName}</p>
      <p className="text-sm text-white/40 leading-relaxed">
        {address.street}{address.building ? `، ${address.building}` : ''}<br />
        {address.district ? `${address.district}، ` : ''}{address.city}
        {address.zipCode ? ` ${address.zipCode}` : ''}
      </p>
      <p className="text-xs text-white/30 mt-1">{address.phone}</p>
      <div className="flex items-center gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
        {onEdit && (
          <button onClick={() => onEdit(address)} className="text-[10px] text-gold/70 hover:text-gold border border-gold/20 px-2 py-1 hover:border-gold/50 transition-all">
            تعديل
          </button>
        )}
        {!address.isDefault && onSetDefault && (
          <button onClick={() => onSetDefault(address.id)} className="text-[10px] text-white/30 hover:text-gold border border-white/10 px-2 py-1 hover:border-gold/30 transition-all">
            تعيين افتراضياً
          </button>
        )}
        {onDelete && (
          <button onClick={() => onDelete(address.id)} className="text-[10px] text-red-400/50 hover:text-red-400 border border-red-500/10 px-2 py-1 hover:border-red-500/30 transition-all">
            حذف
          </button>
        )}
      </div>
    </div>
  )
}
