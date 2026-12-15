-- Visitor tracking for the portfolio: one table, one way in, one way to read.
-- Visitors can only ADD events, through record_visits(). Only people listed in
-- visit_owners, signed in, can read them.

create table public.visit_events (
  id    bigint generated always as identity primary key,
  at    timestamptz not null default now(),
  visit uuid not null,
  view  uuid not null,
  type  text not null check (type in ('view', 'leave', 'click', 'goal', 'error')),
  path  text not null check (length(path) <= 200),
  small boolean not null default false,
  vw    integer not null default 0,
  data  jsonb not null default '{}'::jsonb
);
create index visit_events_at on public.visit_events (at);
alter table public.visit_events enable row level security;

create table public.visit_owners (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.visit_owners enable row level security; -- no policies: nobody can read or change it from the web

create function public.is_visit_owner() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.visit_owners where user_id = (select auth.uid())) $$;

revoke all on public.visit_events, public.visit_owners from anon, authenticated;
grant select on public.visit_events to authenticated;
create policy "Owners read visits" on public.visit_events
  for select to authenticated using ((select public.is_visit_owner()));

create function public.record_visits(events jsonb) returns void
language plpgsql security definer set search_path = ''
as $$
begin
  -- Ignore anything oversized, and stop a flood from filling the database
  if jsonb_typeof(events) is distinct from 'array' or length(events::text) > 60000 then return; end if;
  if jsonb_array_length(events) > 50 then return; end if;
  if (select count(*) from public.visit_events where at > now() - interval '1 minute') > 3000 then return; end if;

  insert into public.visit_events (visit, view, type, path, small, vw, data)
  select (e ->> 'visit')::uuid, (e ->> 'view')::uuid, e ->> 'type', left(e ->> 'path', 200),
         coalesce(e ->> 'small', '') = 'true',
         case when e ->> 'vw' ~ '^[0-9]{1,5}$' then (e ->> 'vw')::integer else 0 end,
         case when jsonb_typeof(e -> 'data') = 'object' then e -> 'data' else '{}'::jsonb end
  from jsonb_array_elements(events) as e
  where e ->> 'visit' ~ '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$'
    and e ->> 'view'  ~ '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$'
    and e ->> 'type' in ('view', 'leave', 'click', 'goal', 'error')
    and e ->> 'path' like '/%'
    and length(coalesce(e ->> 'data', '')) < 4000;
end $$;

revoke execute on function public.record_visits(jsonb), public.is_visit_owner() from public, anon, authenticated;
grant execute on function public.record_visits(jsonb) to anon, authenticated;
grant execute on function public.is_visit_owner() to authenticated;
