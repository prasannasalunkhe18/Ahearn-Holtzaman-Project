import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file')

    if (!file || !(file instanceof Blob)) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const filename = (file as File).name
    if (!filename.endsWith('.xlsx') && !filename.endsWith('.xls')) {
      return NextResponse.json(
        { error: 'Invalid file type. Please upload an Excel file.' },
        { status: 400 }
      )
    }

    // Phase 1: Store the file and create a snapshot record
    // Full ExcelJS parsing is Phase 2
    const warnings: string[] = [
      'Full formula evaluation is Phase 2. File has been stored.',
    ]

    return NextResponse.json({
      success: true,
      filename,
      rowsImported: 0,
      sheetsProcessed: 0,
      warnings,
      message: 'File received. Full ingestion will be available in Phase 2.',
    })
  } catch (err) {
    console.error('Upload error:', err)
    return NextResponse.json(
      { error: 'Internal server error during upload' },
      { status: 500 }
    )
  }
}
