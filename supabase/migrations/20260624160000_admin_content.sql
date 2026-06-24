-- Admin-managed daily content: editable schedule timeline and key/value
-- site settings (e.g. langar information shown on the Daily Schedule page).
-- Hukamnama and booking tables already exist in the initial schema.

create table if not exists public.schedule_items (
  id uuid primary key default gen_random_uuid(),
  sort_order integer not null default 0,
  time_label text not null,
  punjabi text not null,
  english text not null,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.schedule_items enable row level security;
alter table public.site_settings enable row level security;

-- Public can read the live schedule and settings. All writes happen through
-- server routes/actions using the service role, which bypasses RLS.
drop policy if exists "Public can read schedule" on public.schedule_items;
create policy "Public can read schedule"
  on public.schedule_items for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read settings" on public.site_settings;
create policy "Public can read settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

-- Seed the default daily timeline once (only if the table is empty).
insert into public.schedule_items (sort_order, time_label, punjabi, english)
select * from (
  values
    (1, '04:00 AM', 'ਅੰਮ੍ਰਿਤ ਵੇਲਾ', 'Amrit Vela'),
    (2, '05:00 AM', 'ਆਸਾ ਦੀ ਵਾਰ', 'Asa Di Vaar'),
    (3, '06:00 AM', 'ਸੁਖਮਨੀ ਸਾਹਿਬ ਪਾਠ', 'Sukhmani Sahib Path'),
    (4, '08:00 AM', 'ਗੁਰਬਾਣੀ ਕੀਰਤਨ', 'Kirtan Diwan'),
    (5, '12:00 PM', 'ਦੁਪਹਿਰ ਦਾ ਦੀਵਾਨ', 'Afternoon Diwan'),
    (6, '06:00 PM', 'ਰਹਿਰਾਸ ਸਾਹਿਬ', 'Rehras Sahib'),
    (7, '08:00 PM', 'ਸੁਖਾਸਨ ਸਾਹਿਬ', 'Sukhasan Sahib')
) as seed(sort_order, time_label, punjabi, english)
where not exists (select 1 from public.schedule_items);

-- Seed the editable langar information paragraph.
insert into public.site_settings (key, value)
values (
  'langar_info',
  'Langar is free and open to all. Operating hours and special Gurpurab timings are kept up to date by the committee.'
)
on conflict (key) do nothing;
