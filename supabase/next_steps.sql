-- Run this AFTER the basic FindHerNow tables and policies have been created.
-- It matches the current tables: profiles(id, full_name, email, created_at).
-- It creates a profile automatically when a new Auth user signs up, including
-- when email confirmation is enabled and the browser has no active session yet.

create or replace function public.handle_new_findhernow_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.email
  )
  on conflict (id) do update
    set email = excluded.email;
  return new;
end;
$$;

 drop trigger if exists on_findhernow_auth_user_created on auth.users;
 create trigger on_findhernow_auth_user_created
 after insert on auth.users
 for each row execute procedure public.handle_new_findhernow_user();

-- Allow each signed-in user to create only their own profile row.
drop policy if exists "Users can create own profile" on public.profiles;
create policy "Users can create own profile"
on public.profiles
for insert
to authenticated
with check (auth.uid() = id);

-- Let an owner see their own ads, including ones not publicly active.
drop policy if exists "Owners can view their own ads" on public.advertisements;
create policy "Owners can view their own ads"
on public.advertisements
for select
to authenticated
using (auth.uid() = user_id);
