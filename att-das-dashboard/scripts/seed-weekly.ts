/**
 * Seed script: inserts all weekly production rows into Supabase.
 * Run with: npx tsx scripts/seed-weekly.ts
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local
 */

import { createClient } from '@supabase/supabase-js'
import { SOUTH_TUBE_WEEKLY_PRODUCTION as WEEKLY_PRODUCTION_DATA } from '../lib/data/seed-data'

const SNAPSHOT_ID = '00000000-0000-0000-0000-000000000001'

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !key) {
    console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
    process.exit(1)
  }

  const supabase = createClient(url, key)

  // Get location ID for NRT South Tube
  const { data: location, error: locErr } = await supabase
    .from('locations')
    .select('id')
    .eq('slug', 'nrt-south')
    .single()

  if (locErr || !location) {
    console.error('Could not find NRT South Tube location:', locErr)
    process.exit(1)
  }

  const rows = WEEKLY_PRODUCTION_DATA.map((w) => ({
    snapshot_id: SNAPSHOT_ID,
    location_id: location.id,
    period_label: w.period,
    date_start: w.dateStart,
    date_end: w.dateEnd,
    scheduled_hours: w.scheduledHrs,
    shifts_completed: w.shiftsCompleted,
    shifts_total: w.shiftsTotal,
    is_weekend_outage: w.isWeekend,
    lost_time_hours: w.lostTime,
    production_hours: w.production,
    pct_efficiency: w.pct,
    is_blackout_week: w.isBlackout,
  }))

  console.log(`Inserting ${rows.length} weekly production rows...`)

  const { error: insertErr } = await supabase
    .from('weekly_production')
    .insert(rows)

  if (insertErr) {
    console.error('Insert error:', insertErr)
    process.exit(1)
  }

  console.log(`Successfully inserted ${rows.length} rows.`)
}

main()
