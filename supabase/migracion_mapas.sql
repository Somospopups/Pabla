-- Pabla Bonaudi · Paso único: link de Google Maps en site_settings
alter table public.site_settings
  add column if not exists maps_url text not null default 'https://maps.app.goo.gl/yB7AMWc9KiVQpic96';

notify pgrst, 'reload schema';
