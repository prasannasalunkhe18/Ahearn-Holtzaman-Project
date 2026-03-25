-- Insert a seed snapshot
insert into snapshots (id, filename, sheets_processed, is_active)
values ('00000000-0000-0000-0000-000000000001', 'seed_data_dec_2025.xlsx', 14, true);

-- Location KPIs (from December 23, 2025 email + Excel High Level Summary)
-- NRT South Tube
insert into location_kpis (snapshot_id, location_id, scheduled_hours_total,
  lost_time_total, production_hours_total, pct_complete, required_hours_remaining)
select
  '00000000-0000-0000-0000-000000000001',
  id, 3357, 2696, 661, 82, 103
from locations where slug = 'nrt-south';

-- NRT North Tube
insert into location_kpis (snapshot_id, location_id, scheduled_hours_total,
  lost_time_total, production_hours_total, pct_complete, required_hours_remaining)
select
  '00000000-0000-0000-0000-000000000001',
  id, 591, 264, 327, 50, 328
from locations where slug = 'nrt-north';

-- 11th Avenue
insert into location_kpis (snapshot_id, location_id, vent_pct, track_level_pct)
select '00000000-0000-0000-0000-000000000001', id, 100, 98
from locations where slug = '11th-avenue';

-- Weehawken
insert into location_kpis (snapshot_id, location_id, vent_pct, track_level_pct)
select '00000000-0000-0000-0000-000000000001', id, 95, 75
from locations where slug = 'weehawken';

-- North Bergen
insert into location_kpis (snapshot_id, location_id, pct_complete)
select '00000000-0000-0000-0000-000000000001', id, 0
from locations where slug = 'north-bergen';
