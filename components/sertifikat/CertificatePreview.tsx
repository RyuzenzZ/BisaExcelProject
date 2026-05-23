'use client'

import { useRef, useState } from 'react'
import { Download, Link as LinkIcon, Loader2 } from 'lucide-react'
import type { CertificateRecord } from '@/types'
import { formatDate, getLevelLabel } from '@/lib/utils'

interface CertificatePreviewProps {
  certificate: CertificateRecord
}

export function CertificatePreview({ certificate }: CertificatePreviewProps) {
  const certificateRef = useRef<HTMLDivElement>(null)
  const [isDownloading, setIsDownloading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  async function downloadPdf() {
    if (!certificateRef.current) {
      return
    }

    setIsDownloading(true)
    setMessage(null)

    const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
      import('html2canvas'),
      import('jspdf')
    ])

    const canvas = await html2canvas(certificateRef.current, {
      scale: 2,
      backgroundColor: '#ffffff'
    })
    const imageData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()
    const imageWidth = pageWidth
    const imageHeight = (canvas.height * imageWidth) / canvas.width
    let heightLeft = imageHeight
    let position = 0

    pdf.addImage(imageData, 'PNG', 0, position, imageWidth, imageHeight)
    heightLeft -= pageHeight

    while (heightLeft > 0) {
      position = heightLeft - imageHeight
      pdf.addPage()
      pdf.addImage(imageData, 'PNG', 0, position, imageWidth, imageHeight)
      heightLeft -= pageHeight
    }

    pdf.save(`sertifikat-${certificate.verificationCode}.pdf`)
    setIsDownloading(false)
  }

  async function copyShareLink() {
    const shareUrl = window.location.href
    await window.navigator.clipboard.writeText(shareUrl)
    setMessage('Link sertifikat berhasil disalin.')
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={downloadPdf}
          disabled={isDownloading}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 text-sm font-bold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isDownloading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Download className="h-4 w-4" aria-hidden="true" />
          )}
          Download PDF
        </button>
        <button
          type="button"
          onClick={copyShareLink}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 text-sm font-bold text-slate-800 hover:border-brand-primary hover:text-brand-dark"
        >
          <LinkIcon className="h-4 w-4" aria-hidden="true" />
          Salin Share Link
        </button>
      </div>

      {message ? (
        <p className="mb-6 rounded-lg bg-brand-light px-4 py-3 text-sm text-brand-dark">
          {message}
        </p>
      ) : null}

      <div ref={certificateRef} className="grid gap-6 overflow-hidden bg-white sm:gap-8">
        <section className="min-h-[620px] rounded-lg border-2 border-brand-primary bg-white p-4 shadow-sm sm:min-h-[760px] sm:border-4 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:gap-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-brand-dark">
                BisaExcel.id Certificate
              </p>
              <h1 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
                Sertifikat Penyelesaian Test
              </h1>
            </div>
            <div className="rounded-lg bg-brand-light px-4 py-3 text-left sm:text-right">
              <p className="text-xs font-semibold text-brand-dark">Kode Verifikasi</p>
              <p className="mt-1 break-all font-bold text-slate-950">
                {certificate.verificationCode}
              </p>
            </div>
          </div>

          <div className="mt-10 text-center sm:mt-16">
            <p className="text-sm uppercase tracking-wide text-slate-500">
              Diberikan kepada
            </p>
            <h2 className="mt-4 break-words text-3xl font-bold text-slate-950 sm:text-5xl">
              {certificate.userName}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:mt-8 sm:text-lg sm:leading-8">
              Telah menyelesaikan {certificate.testTitle} dan menunjukkan
              pemahaman skill Excel sesuai level test.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-16 sm:grid-cols-3">
            <div className="rounded-lg bg-slate-50 p-5 text-center">
              <p className="text-sm text-slate-500">Nilai</p>
              <p className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
                {certificate.scorePercent}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 p-5 text-center">
              <p className="text-sm text-slate-500">Level</p>
              <p className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
                {getLevelLabel(certificate.level)}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 p-5 text-center">
              <p className="text-sm text-slate-500">Tanggal</p>
              <p className="mt-2 text-xl font-bold text-slate-950">
                {formatDate(certificate.issuedAt)}
              </p>
            </div>
          </div>
        </section>

        <section className="min-h-[620px] rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:min-h-[760px] sm:p-8">
          <p className="text-sm font-bold uppercase tracking-wide text-brand-dark">
            Halaman 2
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-950 sm:text-3xl">
            Rumus dan skill yang dikuasai
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">
            Daftar skill ini dihasilkan dari jawaban benar pada test. Skill akan
            bertambah saat pengguna menyelesaikan test dan challenge lain.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {certificate.unlockedSkills.map((skill) => (
              <div
                key={skill}
                className="rounded-lg border border-slate-200 px-4 py-3 font-semibold text-slate-800"
              >
                {skill}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
