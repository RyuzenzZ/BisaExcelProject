import { Suspense } from 'react'
import { AuthForm } from '@/components/auth/AuthForm'

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-600">Memuat form reset...</div>}>
      <AuthForm mode="reset" />
    </Suspense>
  )
}
