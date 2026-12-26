-- Só o desenvolvedor pode colocar ou remover o Opium Bird. Não apaga dados.
create or replace function public.proteger_aves() returns trigger
language plpgsql as $$
begin
  if not public.sou_dev() and (new.data->'aves') is distinct from (old.data->'aves') then
    raise exception 'Somente o desenvolvedor altera o Opium Bird';
  end if;
  return new;
end $$;
drop trigger if exists proteger_aves on public.estado;
create trigger proteger_aves before update on public.estado
for each row execute function public.proteger_aves();
