# Sistem Pengurusan Keahlian SPPP

Sistem Pengurusan Keahlian **Persatuan Sukan Para Petanque Malaysia** — platform CRUD lengkap untuk permohonan keahlian orang ramai dan persatuan sukan.

## Ciri-ciri

### Laman Awam
- Permohonan keahlian **ahli individu** (orang ramai)
- Permohonan keahlian **persatuan sukan**
- **Semak status** permohonan dengan no. rujukan
- Antara muka Bahasa Malaysia

### Panel Pentadbir
- Dashboard statistik
- CRUD permohonan (semak, lulus, tolak, padam)
- CRUD ahli (kemaskini status, padam)
- Penjanaan automatik no. keahlian selepas kelulusan
- Log masuk selamat (JWT + cookie)

## Teknologi

- Next.js 15 (App Router)
- Prisma ORM + SQLite
- Tailwind CSS 4
- TypeScript + Zod

## Persediaan

```bash
cd C:\Users\okuip\Projects\sppp-keahlian
npm install
npm run db:setup
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

## Akaun Admin (lalai)

- **Emel:** okuipoh@gmail.com
- **Kata Laluan:** admin@123

> Tukar kredensial dalam `.env` sebelum production.

## Struktur API

| Endpoint | Kaedah | Penerangan |
|----------|--------|------------|
| `/api/permohonan/individu` | POST | Hantar permohonan individu |
| `/api/permohonan/persatuan` | POST | Hantar permohonan persatuan |
| `/api/permohonan/semak` | POST | Semak status permohonan |
| `/api/auth/login` | POST | Log masuk admin |
| `/api/admin/permohonan` | GET | Senarai permohonan |
| `/api/admin/permohonan/[id]` | GET/PATCH/DELETE | CRUD permohonan |
| `/api/admin/ahli` | GET | Senarai ahli |
| `/api/admin/ahli/[id]` | GET/PATCH/DELETE | CRUD ahli |
| `/api/admin/stats` | GET | Statistik dashboard |

## Aliran Kerja

1. Pemohon isi borang → terima **no. rujukan** (cth. `SPPP-IND-2026-12345`)
2. Pentadbir semak permohonan → tukar status ke *Dalam Semakan*
3. Pentadbir **luluskan** → sistem jana **no. keahlian** (cth. `AH-IND-2026-1234`)
4. Pemohon semak status menggunakan no. rujukan + IC/emel
