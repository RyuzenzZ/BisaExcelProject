import { Suspense } from 'react'
import { AuthForm } from '@/components/auth/AuthForm'

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-600">Memuat form daftar...</div>}>
      <AuthForm mode="register" />
    </Suspense>
  )
}
