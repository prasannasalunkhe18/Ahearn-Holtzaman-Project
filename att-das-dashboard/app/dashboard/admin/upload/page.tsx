'use client'

import { useState, useCallback } from 'react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

type UploadResult = {
  success: boolean
  rowsImported: number
  sheetsProcessed: number
  warnings: string[]
}

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [result, setResult] = useState<UploadResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files?.[0]) {
      const dropped = e.dataTransfer.files[0]
      if (dropped.name.endsWith('.xlsx') || dropped.name.endsWith('.xls')) {
        setFile(dropped)
        setResult(null)
        setError(null)
      } else {
        setError('Please upload an Excel file (.xlsx or .xls)')
      }
    }
  }, [])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0])
      setResult(null)
      setError(null)
    }
  }

  async function handleUpload() {
    if (!file) return
    setUploading(true)
    setError(null)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const res = await fetch('/api/upload-excel', {
        method: 'POST',
        body: formData,
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error || `Upload failed (${res.status})`)
      }

      const data = await res.json()
      setResult({
        success: true,
        rowsImported: data.rowsImported ?? 0,
        sheetsProcessed: data.sheetsProcessed ?? 0,
        warnings: data.warnings ?? [],
      })
      setFile(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <ScrollReveal>
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-wide text-[#1A1A1A]">Upload Data</h1>
          <p className="mt-2 text-sm text-[#8A8A8A]">
            Upload an Excel workbook (.xlsx) to create a new data snapshot. The file will be
            parsed and ingested into the dashboard database.
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <div className="glass-panel mt-8 p-6">
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`glass-panel flex flex-col items-center justify-center border-2 border-dashed p-12 transition-all ${
            dragActive
              ? 'border-brand-red bg-brand-red/10 shadow-[0_0_40px_rgba(139,26,26,0.15)]'
              : 'border-[#E8E5E0] bg-[#1A1A1A]/[0.02] hover:border-brand-red/40 hover:bg-[#1A1A1A]/[0.04]'
          }`}
        >
          <svg
            className="mb-4 h-12 w-12 text-[#C0BDB8]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              d="M12 16V4m0 0 4 4m-4-4L8 8M4 20h16"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {file ? (
            <div className="text-center">
              <p className="font-medium text-[#1A1A1A]">{file.name}</p>
              <p className="mt-1 text-sm text-[#8A8A8A]">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-sm text-[#5A5A5A]">
                Drag & drop your Excel file here, or{' '}
                <label className="cursor-pointer text-brand-red underline hover:text-red-400">
                  browse
                  <input
                    type="file"
                    accept=".xlsx,.xls"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </p>
              <p className="mt-2 text-xs text-[#8A8A8A]">Accepts .xlsx and .xls files</p>
            </div>
          )}
        </div>

        {file && (
          <button
            onClick={handleUpload}
            disabled={uploading}
            className="mt-4 w-full rounded-md bg-brand-red py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark-red disabled:opacity-50"
          >
            {uploading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Processing sheets...
              </span>
            ) : (
              'Upload & Process'
            )}
          </button>
        )}

        {error && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {result && (
          <div className="glass-panel mt-4 border-brand-green/30 bg-brand-green/10 p-4">
            <h3 className="font-heading text-lg font-semibold text-green-600">
              Upload Successful
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-[#8A8A8A]">Rows Imported</p>
                <p className="font-heading text-2xl text-[#1A1A1A]">{result.rowsImported}</p>
              </div>
              <div>
                <p className="text-xs text-[#8A8A8A]">Sheets Processed</p>
                <p className="font-heading text-2xl text-[#1A1A1A]">{result.sheetsProcessed}</p>
              </div>
            </div>
            {result.warnings.length > 0 && (
              <div className="mt-3 border-t border-[#E8E5E0] pt-3">
                <p className="text-xs font-medium text-brand-amber">Warnings:</p>
                <ul className="mt-1 space-y-1">
                  {result.warnings.map((w, i) => (
                    <li key={i} className="text-xs text-[#8A8A8A]">
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={180}>
        <div className="glass-panel mt-8 p-6">
        <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#8A8A8A]">
          How it works
        </h3>
        <ol className="mt-3 space-y-2 text-sm text-[#8A8A8A]">
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5F4F0] text-xs font-medium text-[#5A5A5A]">
              1
            </span>
            Upload your Excel workbook with the latest project data
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5F4F0] text-xs font-medium text-[#5A5A5A]">
              2
            </span>
            The system parses each sheet and extracts production data
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5F4F0] text-xs font-medium text-[#5A5A5A]">
              3
            </span>
            A new snapshot is created and the dashboard updates automatically
          </li>
        </ol>
        </div>
      </ScrollReveal>
    </div>
  )
}
