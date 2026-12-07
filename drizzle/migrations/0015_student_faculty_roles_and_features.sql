-- 0015: Student & Faculty role registration, account status (suspend/unblock),
-- preferred reservation date, book shortage requests, and staff notification RPCs.

alter table public.profiles
  add column if not exists account_status text not null default 'active'
  check (account_status in ('active', 'suspended'));

alter table public.reservations
  add column if not exists preferred_date timestamptz;

create table if not exists public.book_shortage_requests (
  id uuid primary key default gen_random_uuid(),
  book_id uuid references public.books(id) on delete set null,
  title text not null,
  reason text not null,
  requested_by uuid references auth.users(id) on delete set null,
  status text not null default 'open' check (status in ('open', 'resolved')),
  created_at timestamptz not null default now()
);

alter table public.book_shortage_requests enable row level security;

drop policy if exists "Staff can read shortage requests" on public.book_shortage_requests;
create policy "Staff can read shortage requests"
  on public.book_shortage_requests for select to authenticated
  using (
    public.has_role(auth.uid(), 'admin')
    or public.has_role(auth.uid(), 'super_admin')
    or public.has_role(auth.uid(), 'librarian')
  );

grant select on public.book_shortage_requests to authenticated;

-- Assign only 'student' or 'faculty' during self-registration (never admin/super_admin)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role text := lower(coalesce(new.raw_user_meta_data->>'role', 'student'));
  assigned_role public.app_role := case
    when requested_role = 'faculty' then 'faculty'::public.app_role
    else 'student'::public.app_role
  end;
begin
  insert into public.profiles (id, full_name, email, student_id)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    new.email,
    nullif(trim(coalesce(new.raw_user_meta_data->>'student_id', '')), '')
  )
  on conflict (id) do nothing;

  insert into public.user_roles (user_id, role)
  values (new.id, assigned_role)
  on conflict (user_id, role) do nothing;

  return new;
end;
$$;

-- Super Admin or Admin: suspend or unblock a member account
create or replace function public.super_admin_set_account_status(_user_id uuid, _status text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  is_super boolean := public.has_role(auth.uid(), 'super_admin');
  is_admin boolean := public.has_role(auth.uid(), 'admin');
  target_is_privileged boolean := public.has_role(_user_id, 'super_admin') or public.has_role(_user_id, 'admin');
begin
  if not (is_super or is_admin) then
    raise exception 'Admin or Super Admin access required';
  end if;
  if _user_id = auth.uid() then
    raise exception 'Cannot change your own account status';
  end if;
  if not is_super and target_is_privileged then
    raise exception 'Only a Super Admin can suspend or unblock Admin accounts';
  end if;
  if _status not in ('active', 'suspended') then
    raise exception 'Invalid account status';
  end if;

  update public.profiles set account_status = _status where id = _user_id;

  insert into public.admin_audit_log (actor_id, action, entity, entity_id)
  values (auth.uid(), 'set_account_status_' || _status, 'profiles', _user_id::text);
end;
$$;

-- Admin: report low stock or new book shortage to Super Admin
create or replace function public.admin_report_shortage(_book_id uuid, _title text, _reason text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  new_id uuid;
begin
  if not (public.has_role(auth.uid(), 'admin') or public.has_role(auth.uid(), 'super_admin') or public.has_role(auth.uid(), 'librarian')) then
    raise exception 'Management access required';
  end if;

  insert into public.book_shortage_requests (book_id, title, reason, requested_by)
  values (_book_id, trim(_title), trim(_reason), auth.uid())
  returning id into new_id;

  return new_id;
end;
$$;

-- Super Admin: resolve a shortage request
create or replace function public.super_admin_resolve_shortage(_id uuid, _status text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.has_role(auth.uid(), 'super_admin') then
    raise exception 'Super admin access required';
  end if;
  if _status not in ('open', 'resolved') then
    raise exception 'Invalid status';
  end if;

  update public.book_shortage_requests set status = _status where id = _id;
end;
$$;

-- Admin / Super Admin: send a notification to a Student or Faculty member
create or replace function public.admin_send_notification(
  _user_id uuid,
  _title text,
  _message text,
  _type text default 'announcement'
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  new_id uuid;
begin
  if not (public.has_role(auth.uid(), 'admin') or public.has_role(auth.uid(), 'super_admin') or public.has_role(auth.uid(), 'librarian')) then
    raise exception 'Management access required';
  end if;

  insert into public.notifications (user_id, type, title, message, link)
  values (_user_id, _type, trim(_title), trim(_message), '/notifications')
  returning id into new_id;

  return new_id;
end;
$$;

-- Super Admin: delete a book
create or replace function public.super_admin_delete_book(_book_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.has_role(auth.uid(), 'super_admin') then
    raise exception 'Super admin access required';
  end if;

  delete from public.books where id = _book_id;

  insert into public.admin_audit_log (actor_id, action, entity, entity_id)
  values (auth.uid(), 'delete_book', 'books', _book_id::text);
end;
$$;

grant execute on function public.super_admin_set_account_status(uuid, text) to authenticated;
grant execute on function public.admin_report_shortage(uuid, text, text) to authenticated;
grant execute on function public.super_admin_resolve_shortage(uuid, text) to authenticated;
grant execute on function public.admin_send_notification(uuid, text, text, text) to authenticated;
grant execute on function public.super_admin_delete_book(uuid) to authenticated;
