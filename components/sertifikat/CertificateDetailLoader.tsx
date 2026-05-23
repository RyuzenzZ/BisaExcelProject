'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { CertificateRecord } from '@/types'
import { getStoredCertificateById } from '@/lib/progress-storage'
import { CertificatePreview } from '@/components/sertifikat/CertificatePreview'

interface CertificateDetailLoaderProps {
  certificateId: string
}

export function CertificateDetailLoader({
  certificateId
}: CertificateDetailLoaderProps) {
  const [certificate, setCertificate] = useState<CertificateRecord | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setCertificate(getStoredCertificateById(certificateId) ?? null)
    setIsLoaded(true)
  }, [certificateId])

  if (!isLoaded) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-600">
        Memuat sertifikat...
      </div>
    )
  }

  if (!certificate) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-slate-950">Sertifikat belum ditemukan</h1>
        <p className="mt-2 text-sm text-slate-600">
          Sertifikat tersimpan di browser setelah pengguna lulus test.
        </p>
        <Link
          href="/test-excel"
          className="mt-5 inline-flex rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
        >
          Kerjakan Test
        </Link>
      </div>
    )
  }

  return <CertificatePreview certificate={certificate} />
}
