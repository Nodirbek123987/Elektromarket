-- =====================================================================
-- Ограничение записи в products и storage только для администратора.
-- ВЫПОЛНЯТЬ ВРУЧНУЮ в Supabase → SQL Editor (НЕ класть в supabase/migrations,
-- чтобы не применилось автоматически и вы не потеряли доступ в админку).
--
-- Проблема: сейчас INSERT/UPDATE/DELETE разрешены ЛЮБОМУ authenticated
-- пользователю. Если в Supabase включена регистрация (по умолчанию да),
-- любой человек может создать аккаунт через API и удалить/изменить весь каталог.
--
-- Порядок:
--   1) Шаг 1 (назначить роль себе)
--   2) Выйти из /admin и войти заново (роль попадает в токен при входе)
--   3) Шаг 2 (политики)
--   4) Authentication → отключить "Allow new users to sign up"
-- =====================================================================

-- ШАГ 1. Замените email на email администратора из Authentication → Users
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'ВАШ_EMAIL@example.com';

-- ШАГ 2. Политики только для admin
drop policy if exists "Authenticated users can insert products" on public.products;
drop policy if exists "Authenticated users can update products" on public.products;
drop policy if exists "Authenticated users can delete products" on public.products;

create policy "Admins can insert products" on public.products
  for insert to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update products" on public.products
  for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete products" on public.products
  for delete to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Хранилище картинок
drop policy if exists "Authenticated users can upload product images" on storage.objects;
drop policy if exists "Authenticated users can update product images" on storage.objects;
drop policy if exists "Authenticated users can delete product images" on storage.objects;

create policy "Admins can upload product images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'product-images' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can update product images" on storage.objects
  for update to authenticated
  using (bucket_id = 'product-images' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete product images" on storage.objects
  for delete to authenticated
  using (bucket_id = 'product-images' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
