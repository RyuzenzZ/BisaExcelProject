'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Award } from 'lucide-react'
import type { CertificateRecord } from '@/types'
import { getStoredCertificates } from '@/lib/progress-storage'
import { formatDate, getLevelLabel } from '@/lib/utils'

export function CertificateList() {
  const [certificates, setCertificates] = useState<CertificateRecord[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setCertificates(getStoredCertificates())
    setIsLoaded(true)
  }, [])

  if (!isLoaded) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-600">
        Memuat sertifikat...
      </div>
    )
  }

  if (certificates.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
        <Award className="mx-auto h-8 w-8 text-brand-primary" aria-hidden="true" />
        <h2 className="mt-4 font-bold text-slate-950">Belum ada sertifikat</h2>
        <p className="mt-2 text-sm text-slate-600">
          Selesaikan test dengan nilai lulus untuk membuka sertifikat otomatis.
        </p>
        <Link
          href="/test-excel"
          className="mt-5 inline-flex rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
        >
          Mulai Test
        </Link>
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {certificates.map((certificate) => (
        <article
          key={certificate.id}
          className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-brand-dark">
                {certificate.testTitle}
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-950">
                {certificate.userName}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Nilai {certificate.scorePercent} - {getLevelLabel(certificate.level)} -{' '}
                {formatDate(certificate.issuedAt)}
              </p>
            </div>
            <Link
              href={`/competency/sertifikat/${certificate.id}`}
              className="inline-flex rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
            >
              Lihat Sertifikat
            </Link>
          </div>
        </article>
      ))}
    </div>
  )
}
