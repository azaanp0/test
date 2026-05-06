interface AdminHeaderProps {
  label?: string
  title: string
  action?: React.ReactNode
}

export default function AdminHeader({ label, title, action }: AdminHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        {label && <p className="text-[10px] tracking-[4px] text-gold/60 mb-1">{label}</p>}
        <h1 className="text-2xl font-medium text-white/80">{title}</h1>
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
