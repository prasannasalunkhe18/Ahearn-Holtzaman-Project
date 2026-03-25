import { NextResponse } from 'next/server'

export async function GET() {
  // Phase 2: Generate a PDF snapshot of the dashboard
  return NextResponse.json({
    message: 'PDF report generation is coming in Phase 2.',
    status: 'not_implemented',
  })
}
