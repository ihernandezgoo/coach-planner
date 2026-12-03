do $$
begin
  if exists (
    select 1 from pg_enum
    where enumtypid = 'public.estado_jugador'::regtype and enumlabel = 'medikua'
  ) and not exists (
    select 1 from pg_enum
    where enumtypid = 'public.estado_jugador'::regtype and enumlabel = 'besteak'
  ) then
    alter type public.estado_jugador rename value 'medikua' to 'besteak';
  end if;
end $$;
