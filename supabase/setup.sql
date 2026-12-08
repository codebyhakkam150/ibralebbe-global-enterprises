-- Run in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.products(
 id uuid primary key default gen_random_uuid(),
 name text not null check(char_length(name) between 1 and 120),
 category text not null check(category in ('import','export')),
 description text default '', image_url text, sort_order integer not null default 0,
 is_active boolean not null default true, created_at timestamptz not null default now()
);
create table if not exists public.admins(user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.products enable row level security;
alter table public.admins enable row level security;
drop policy if exists "Public read active products" on public.products;
create policy "Public read active products" on public.products for select to anon,authenticated using(is_active=true);
drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products" on public.products for all to authenticated
using(exists(select 1 from public.admins where user_id=auth.uid()))
with check(exists(select 1 from public.admins where user_id=auth.uid()));
drop policy if exists "Admins read own row" on public.admins;
create policy "Admins read own row" on public.admins for select to authenticated using(user_id=auth.uid());
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('product-images','product-images',true,5242880,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
drop policy if exists "Public view product images" on storage.objects;
create policy "Public view product images" on storage.objects for select to anon,authenticated using(bucket_id='product-images');
drop policy if exists "Admin upload product images" on storage.objects;
create policy "Admin upload product images" on storage.objects for insert to authenticated with check(bucket_id='product-images' and exists(select 1 from public.admins where user_id=auth.uid()));
drop policy if exists "Admin update product images" on storage.objects;
create policy "Admin update product images" on storage.objects for update to authenticated using(bucket_id='product-images' and exists(select 1 from public.admins where user_id=auth.uid())) with check(bucket_id='product-images' and exists(select 1 from public.admins where user_id=auth.uid()));
drop policy if exists "Admin delete product images" on storage.objects;
create policy "Admin delete product images" on storage.objects for delete to authenticated using(bucket_id='product-images' and exists(select 1 from public.admins where user_id=auth.uid()));
