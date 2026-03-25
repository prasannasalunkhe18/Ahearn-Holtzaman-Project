export type LocationType = 'tunnel' | 'vent_plant' | 'support'
export type InstallationStatus = 'complete' | 'in_progress' | 'pending_access' | 'not_started'
export type TestingStatus = 'completed' | 'in_progress' | 'pending' | 'not_started'
export type Tube = 'north' | 'south'

export interface Location {
  id: string
  name: string
  slug: string
  type: LocationType
  created_at: string
}

export interface Snapshot {
  id: string
  uploaded_by: string | null
  uploaded_at: string
  filename: string
  sheets_processed: number | null
  warnings: Record<string, unknown> | null
  is_active: boolean
}

export interface LocationKPI {
  id: string
  snapshot_id: string
  location_id: string
  scheduled_hours_total: number | null
  lost_time_total: number | null
  production_hours_total: number | null
  pct_complete: number | null
  required_hours_remaining: number | null
  pct_balance_remaining: number | null
  vent_pct: number | null
  track_level_pct: number | null
  updated_at: string
  locations?: Location
}

export interface WeeklyProduction {
  id: string
  snapshot_id: string
  location_id: string
  period_label: string
  date_start: string | null
  date_end: string | null
  scheduled_hours: number
  shifts_completed: number | null
  shifts_total: number
  is_weekend_outage: boolean
  lost_time_hours: number | null
  production_hours: number | null
  pct_efficiency: number | null
  is_blackout_week: boolean
  lost_time_reason: string | null
  notes: string | null
  created_at: string
  created_by: string | null
}

export interface InstallationItem {
  id: string
  snapshot_id: string
  location_id: string
  category_name: string
  unit: string | null
  total_scope: number | null
  installed_qty: number | null
  balance_qty: number | null
  pct_complete: number | null
  status: InstallationStatus
  shift_type: string | null
  required_hours_remaining: number | null
  notes: string | null
}

export interface RFTestSegment {
  id: string
  snapshot_id: string
  location_id: string
  segment_name: string | null
  approx_length_ft: number | null
  mm_marker_start: string | null
  mm_marker_end: string | null
  testing_status: TestingStatus
  notes: string | null
  last_tested_date: string | null
}

export interface RemoteTracker {
  id: string
  snapshot_id: string
  location_id: string
  tube: Tube
  remote_set_number: number
  remote_designation: string | null
  wall_mounted: number | null
  power_cord_installed: number | null
  remote_fully_powered: number | null
  disconnect_power_wip: number | null
  radiax_trunk_installed: number | null
  coax_jumper_connected: number | null
  pim_completed: number | null
  sweep_completed: number | null
  fiber_trunk_installed: number | null
  fiber_patch_installed: number | null
  fiber_fully_spliced: number | null
  fiber_jumper_connected: number | null
  otdr_test: number | null
  labeling: number | null
  total_hours_calculated: number | null
}

export interface ProgressPhoto {
  id: string
  location_id: string
  storage_path: string
  caption: string | null
  taken_date: string | null
  uploaded_at: string
  uploaded_by: string | null
}

export interface WeeklyProductionSeed {
  period: string
  dateStart: string
  dateEnd: string
  scheduledHrs: number
  shiftsCompleted: number
  shiftsTotal: number
  lostTime: number
  production: number
  pct: number
  isBlackout: boolean
  isWeekend: boolean
}

export interface InstallationItemSeed {
  category: string
  unit: string
  totalScope: number | null
  installed: number | null
  balance: number
  pct: number
  status: InstallationStatus
  notes?: string
}

export interface RFTestSegmentSeed {
  segment: string
  approxLength: number | null
  status: TestingStatus | string
  notes: string
}
