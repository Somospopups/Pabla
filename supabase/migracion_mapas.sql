-- Pabla Bonaudi · Paso único: link y visibilidad de Google Maps en site_settings
-- (1) link corto del consultorio (default: la ficha que compartió Pabla)
alter table public.site_settings
  add column if not exists maps_url text not null default 'https://maps.app.goo.gl/yB7AMWc9KiVQpic96';

-- (2) interruptor: mostrar u ocultar en la web pública el bloque
--     "Dejar reseña en Google" + "Cómo llegar" (default: apagado)
alter table public.site_settings
  add column if not exists maps_enabled boolean not null default false;

notify pgrst, 'reload schema';
