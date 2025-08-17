
# AquaFish — інтернет‑магазин рибок (Next.js + Supabase)

Готовий шаблон магазину з каталогом, кошиком, адмінкою та збереженням у базі Supabase.

## Швидкий старт

1. **Створи проект у Supabase** → у налаштуваннях скопіюй `Project URL` і `anon` ключ.
2. Встав значення у `.env.local` (див. `.env.example`).
3. Імпортуй `supabase.sql` у Supabase SQL Editor (створить таблиці `products` і `orders` + політики).
4. Встанови залежності та запусти:
   ```bash
   npm i
   npm run dev
   ```
5. **Деплой на Vercel** – імпортуй репозиторій, додай ті самі env змінні (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_ADMIN_PASSWORD`).

> Для демо адмін‑пароль задається через `NEXT_PUBLIC_ADMIN_PASSWORD` (за замовчуванням `admin123`). Для реального продакшн – зроби справжню аутентифікацію (Supabase Auth) та посилені RLS.

## Схема БД
- `products`: список товарів.
- `orders`: збереження замовлень у форматі JSON.

## Налаштування політик (RLS)
SQL у файлі `supabase.sql` вмикає RLS та дозволяє читання `products` всім, а зміни лише з service role (для демо – також insert/update/delete через anon, але ти можеш звузити).

## Стек
- Next.js (App Router), TypeScript, Tailwind
- Supabase (Postgres + RLS)
- framer-motion, lucide-react

Успіхів 🐠
