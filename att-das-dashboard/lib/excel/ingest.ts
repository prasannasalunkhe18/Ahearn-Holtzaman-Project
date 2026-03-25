/**
 * Excel ingestion module using ExcelJS.
 * Phase 2: This will parse uploaded Excel workbooks and extract
 * weekly production, installation items, and KPI data into Supabase.
 */

export async function parseWorkbook(_buffer: Buffer): Promise<{
  sheetsProcessed: number
  rowsImported: number
  warnings: string[]
}> {
  // Placeholder for Phase 2 implementation
  return {
    sheetsProcessed: 0,
    rowsImported: 0,
    warnings: ['ExcelJS parsing not yet implemented'],
  }
}
