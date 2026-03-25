-- Locations
create table locations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  type text not null check (type in ('tunnel','vent_plant','support')),
  created_at timestamptz default now()
);

insert into locations (name, slug, type) values
  ('NRT South Tube', 'nrt-south', 'tunnel'),
  ('NRT North Tube', 'nrt-north', 'tunnel'),
  ('11th Avenue', '11th-avenue', 'vent_plant'),
  ('Weehawken', 'weehawken', 'vent_plant'),
  ('North Bergen', 'north-bergen', 'support');

-- Snapshots (versioned Excel uploads)
create table snapshots (
  id uuid primary key default gen_random_uuid(),
  uploaded_by uuid references auth.users(id),
  uploaded_at timestamptz default now(),
  filename text not null,
  sheets_processed int,
  warnings jsonb,
  is_active boolean default true
);

-- Location KPIs (one row per location per snapshot)
create table location_kpis (
  id uuid primary key default gen_random_uuid(),
  snapshot_id uuid references snapshots(id),
  location_id uuid references locations(id),
  scheduled_hours_total numeric,
  lost_time_total numeric,
  production_hours_total numeric,
  pct_complete numeric,
  required_hours_remaining numeric,
  pct_balance_remaining numeric,
  vent_pct numeric,
  track_level_pct numeric,
  updated_at timestamptz default now()
);

-- Weekly production rows
create table weekly_production (
  id uuid primary key default gen_random_uuid(),
  snapshot_id uuid references snapshots(id),
  location_id uuid references locations(id),
  period_label text not null,
  date_start date,
  date_end date,
  scheduled_hours numeric not null,
  shifts_completed int,
  shifts_total int default 4,
  is_weekend_outage boolean default false,
  lost_time_hours numeric,
  production_hours numeric,
  pct_efficiency numeric,
  is_blackout_week boolean default false,
  lost_time_reason text,
  notes text,
  created_at timestamptz default now(),
  created_by uuid references auth.users(id)
);

-- Installation items (per location)
create table installation_items (
  id uuid primary key default gen_random_uuid(),
  snapshot_id uuid references snapshots(id),
  location_id uuid references locations(id),
  category_name text not null,
  unit text,
  total_scope numeric,
  installed_qty numeric,
  balance_qty numeric,
  pct_complete numeric,
  status text check (status in ('complete','in_progress','pending_access','not_started')),
  shift_type text,
  required_hours_remaining numeric,
  notes text
);

-- RF test segments
create table rf_test_segments (
  id uuid primary key default gen_random_uuid(),
  snapshot_id uuid references snapshots(id),
  location_id uuid references locations(id),
  segment_name text,
  approx_length_ft numeric,
  mm_marker_start text,
  mm_marker_end text,
  testing_status text check (testing_status in ('completed','in_progress','pending','not_started')),
  notes text,
  last_tested_date date
);

-- Per-remote NRT tracker
create table remote_tracker (
  id uuid primary key default gen_random_uuid(),
  snapshot_id uuid references snapshots(id),
  location_id uuid references locations(id),
  tube text check (tube in ('north','south')),
  remote_set_number int,
  remote_designation text,
  wall_mounted numeric,
  power_cord_installed numeric,
  remote_fully_powered numeric,
  disconnect_power_wip numeric,
  radiax_trunk_installed numeric,
  coax_jumper_connected numeric,
  pim_completed numeric,
  sweep_completed numeric,
  fiber_trunk_installed numeric,
  fiber_patch_installed numeric,
  fiber_fully_spliced numeric,
  fiber_jumper_connected numeric,
  otdr_test numeric,
  labeling numeric,
  total_hours_calculated numeric
);

-- Progress photos
create table progress_photos (
  id uuid primary key default gen_random_uuid(),
  location_id uuid references locations(id),
  storage_path text not null,
  caption text,
  taken_date date,
  uploaded_at timestamptz default now(),
  uploaded_by uuid references auth.users(id)
);

-- Enable RLS
alter table location_kpis enable row level security;
alter table weekly_production enable row level security;
alter table installation_items enable row level security;
alter table rf_test_segments enable row level security;
alter table remote_tracker enable row level security;
alter table progress_photos enable row level security;
alter table snapshots enable row level security;

-- Public read policy (all authenticated users can read)
create policy "authenticated read" on location_kpis for select using (auth.role() = 'authenticated');
create policy "authenticated read" on weekly_production for select using (auth.role() = 'authenticated');
create policy "authenticated read" on installation_items for select using (auth.role() = 'authenticated');
create policy "authenticated read" on rf_test_segments for select using (auth.role() = 'authenticated');
create policy "authenticated read" on remote_tracker for select using (auth.role() = 'authenticated');
create policy "authenticated read" on progress_photos for select using (auth.role() = 'authenticated');
create policy "authenticated read" on snapshots for select using (auth.role() = 'authenticated');
