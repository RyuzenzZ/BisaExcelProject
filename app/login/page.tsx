import { Suspense } from 'react'
import { AuthForm } from '@/components/auth/AuthForm'

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-600">Memuat form masuk...</div>}>
      <AuthForm mode="login" />
    </Suspense>
  )
}
