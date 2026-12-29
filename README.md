# Ideas Suitmedia

Halaman daftar Ideas untuk technical test magang Suitmedia, dikerjakan oleh Dirga Yuditama.

Demo: https://project-test-dirga-yuditama.vercel.app

## Tech stack

| Teknologi       | Versi  |
| --------------- | ------ |
| Next.js         | 16.5.3 |
| React           | 19.3.1 |
| TypeScript      | 5.9.3  |
| Tailwind CSS    | 4.3.3  |
| hamburger-react | 3.1.0  |
| Biome           | 2.4.2  |

## Running the project

Copy `.env.example` menjadi `.env`, lalu isi `IDEAS_API_URL` dengan URL API ideas.

```bash
cp .env.example .env
```

Dengan bun:

```bash
bun install
bun dev
```

Atau dengan npm:

```bash
npm install
npm run dev
```

Setelah itu, buka http://localhost:3000.

## Limitation

Sekarang semua card menampilkan placeholder logo Suitmedia karena thumbnail dari API tidak dapat diakses. Pada 29 Desember 2026 saya mengecek 274 post: 269 memiliki URL thumbnail tetapi semuanya return 403, sedangkan 5 lainnya tidak memiliki gambar. URL dari API tetap digunakan, sehingga gambar aslinya akan muncul jika aksesnya dibuka.

## Structure

```text
src
├── app                # route halaman
│   ├── api/ideas      # proxy API
│   └── ideas          # halaman Ideas
├── features
│   └── ideas          # fetch data dan parameter URL
│       ├── components # card, daftar post, pagination
│       └── hooks
└── shared             # dipakai bersama
    ├── components     # header, banner, placeholder
    └── hooks
```