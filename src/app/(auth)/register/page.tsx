'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { registerSchema, type RegisterInput } from '@/lib/validations'
import toast from 'react-hot-toast'

export default function RegisterPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterInput) => {
    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await res.json()
      if (!res.ok) throw new Error(result.error)

      const signInResult = await signIn('credentials', { email: data.email, password: data.password, redirect: false })
      if (signInResult?.ok) {
        toast.success('مرحباً بكِ في سحر! ✦')
        router.push('/')
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'حدث خطأ، حاولي مرة أخرى')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-10">
        <p className="text-[11px] tracking-[6px] text-gold mb-3">JOIN US</p>
        <h1 className="font-serif text-4xl italic text-white mb-2">إنشاء حساب</h1>
        <p className="text-sm text-white/40">انضمي إلى عائلة سحر</p>
      </div>

      <div className="border border-gold/15 p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="الاسم الكامل" placeholder="نورة الأحمدي" error={errors.name?.message} {...register('name')} />
          <Input label="رقم الهاتف (اختياري)" type="tel" placeholder="05xxxxxxxx" {...register('phone')} />
          <Input label="البريد الإلكتروني" type="email" placeholder="example@email.com" error={errors.email?.message} {...register('email')} />
          <Input label="كلمة المرور" type="password" placeholder="••••••••" hint="8 أحرف على الأقل" error={errors.password?.message} {...register('password')} />
          <Button type="submit" variant="primary" fullWidth size="lg" loading={loading}>
            إنشاء الحساب
          </Button>
        </form>
        <p className="text-center text-xs text-white/30 mt-6">
          لديكِ حساب؟{' '}
          <Link href="/login" className="text-gold hover:underline">تسجيل الدخول</Link>
        </p>
      </div>
    </div>
  )
}
