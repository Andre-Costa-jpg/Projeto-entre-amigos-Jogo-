-- Rode este arquivo inteiro no SQL Editor do Supabase.
create extension if not exists pgcrypto with schema extensions;

-- Estado compartilhado da expedição (uma única linha)
create table if not exists public.estado (
  id int primary key check (id = 1),
  data jsonb not null,
  versao int not null default 0
);

create table if not exists public.alertas (
  id uuid primary key,
  data jsonb not null,
  criado timestamptz not null default now()
);

-- Guarda só o hash do código. Ninguém lê esta tabela pelo site.
create table if not exists public.segredo (
  id int primary key check (id = 1),
  hash text not null
);

alter table public.estado  enable row level security;
alter table public.alertas enable row level security;
alter table public.segredo enable row level security;

-- Sessões (login em um aparelho) liberadas com o código
create table if not exists public.dev_sessoes (
  session_id uuid primary key,
  criado timestamptz not null default now()
);
alter table public.dev_sessoes enable row level security;
revoke all on public.dev_sessoes from anon, authenticated;

revoke all on public.estado, public.alertas, public.segredo from anon, authenticated;
grant select, insert, update on public.estado, public.alertas to authenticated;
grant delete on public.alertas to authenticated;

drop function if exists public.apagar_alerta(uuid, text);

create or replace function public.sou_dev() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from dev_sessoes where session_id = (auth.jwt()->>'session_id')::uuid);
$$;

create or replace function public.ativar_dev(p_code text) returns boolean
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not exists (select 1 from segredo where hash = crypt(p_code, hash)) then
    return false;
  end if;
  insert into dev_sessoes (session_id) values ((auth.jwt()->>'session_id')::uuid)
  on conflict do nothing;
  return true;
end;
$$;

create or replace function public.sair_dev() returns void
language sql security definer set search_path = public as $$
  delete from dev_sessoes where session_id = (auth.jwt()->>'session_id')::uuid;
$$;

revoke all on function public.sou_dev(), public.ativar_dev(text), public.sair_dev() from public, anon;
grant execute on function public.sou_dev(), public.ativar_dev(text), public.sair_dev() to authenticated;

-- Impede que quem não é desenvolvedor mude torre, painel, suprimentos, condição e códigos
create or replace function public.proteger_estado() returns trigger
language plpgsql set search_path = public as $$
begin
  if public.sou_dev() then return new; end if;
  if (new.data->'tower') is distinct from (old.data->'tower')
     or (new.data->'codes') is distinct from (old.data->'codes')
     or (select jsonb_agg(jsonb_build_array(x->'s', x->'l') order by n) from jsonb_array_elements(new.data->'m') with ordinality t(x, n))
        is distinct from
        (select jsonb_agg(jsonb_build_array(x->'s', x->'l') order by n) from jsonb_array_elements(old.data->'m') with ordinality t(x, n))
     or (select jsonb_agg(jsonb_build_array(x->'st', x->'sup') order by n) from jsonb_array_elements(new.data->'b') with ordinality t(x, n))
        is distinct from
        (select jsonb_agg(jsonb_build_array(x->'st', x->'sup') order by n) from jsonb_array_elements(old.data->'b') with ordinality t(x, n))
  then
    raise exception 'apenas o desenvolvedor pode alterar esses campos';
  end if;
  return new;
end;
$$;

drop trigger if exists proteger on public.estado;
create trigger proteger before update on public.estado
for each row execute function public.proteger_estado();

drop policy if exists estado_equipe on public.estado;
create policy estado_equipe on public.estado for select to authenticated using (true);
drop policy if exists estado_criar on public.estado;
create policy estado_criar on public.estado for insert to authenticated with check (public.sou_dev());
drop policy if exists estado_mudar on public.estado;
create policy estado_mudar on public.estado for update to authenticated using (true) with check (true);
drop policy if exists alertas_ler on public.alertas;
create policy alertas_ler on public.alertas for select to authenticated using (true);
drop policy if exists alertas_criar on public.alertas;
create policy alertas_criar on public.alertas for insert to authenticated with check (public.sou_dev());
drop policy if exists alertas_mudar on public.alertas;
create policy alertas_mudar on public.alertas for update to authenticated using (public.sou_dev()) with check (public.sou_dev());
drop policy if exists alertas_apagar on public.alertas;
create policy alertas_apagar on public.alertas for delete to authenticated using (public.sou_dev());

-- Fichas da equipe e dos sobreviventes: só o desenvolvedor lê e escreve
create table if not exists public.privado (
  id int primary key check (id = 1),
  data jsonb not null,
  versao int not null default 0
);
alter table public.privado enable row level security;
revoke all on public.privado from anon, authenticated;
grant select, insert, update on public.privado to authenticated;
drop policy if exists privado_dev on public.privado;
create policy privado_dev on public.privado for all to authenticated
  using (public.sou_dev()) with check (public.sou_dev());
