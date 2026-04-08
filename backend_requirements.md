# Rangkuman Kebutuhan Data Backend (Venuly Project)

Halo, untuk membantu Antigravity (AI assistant) menyelesaikan integrasi website Venuly dengan cepat tanpa error, mohon bantuan untuk menyediakan data berikut:

### 1. Connection String Database (Versi IPv4/Pooler)
Karena lingkungan kerja saat ini tidak mendukung IPv6, kami memerlukan **Connection Pooler URL** dari Dashboard Supabase.
*   **Format**: `postgresql://postgres.[PROJECT_REF]:[PASSWORD]@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true`
*   **Catatan**: Mohon pastikan Port yang digunakan adalah **6543** (bukan 5432).

### 2. Verifikasi Password
Mohon pastikan password `qgshb9MYWeJVZULR` sudah benar untuk user `postgres`. Saat ini penggunaan pooler dengan user `postgres.jltoraaozdbzllbujfis` menghasilkan error `Tenant or user not found`.

### 3. Supabase API Keys
Kami memerlukan dua kunci ini untuk jalur integrasi cadangan lewat HTTP:
*   **Anon Key** (public)
*   **Service Role Key** (secret)

### Alasan Teknis:
*   **IPv6 Issue**: Koneksi standar Supabase ke port 5432 gagal karena masalah jaringan IPv6 di sisi terminal (ENETUNREACH).
*   **Auth Issue**: Pooler (Port 6543) menolak kredensial yang kami miliki saat ini.

---
**Goal**: Begitu data ini ada, Antigravity akan langsung melakukan `db push` dan `db seed` untuk mengisi data event (Music, Culinary, dll) agar dashboard siap dikumpulkan besok pagi.
