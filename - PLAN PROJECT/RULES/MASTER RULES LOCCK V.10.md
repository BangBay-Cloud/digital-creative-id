# 📜 AI-STUDIO PROJECT LOCK v1.0

## Panduan Konsistensi & Aturan Kode Tim

Dokumen ini wajib dipatuhi oleh seluruh developer (Frontend & Backend) agar project tetap konsisten, mudah dirawat, aman, dan scalable.

# PROJECT LOCK tidak boleh diubah tanpa keputusan bersama.

---

# 🚀 1. Golden Flow (Alur Data Wajib)

Seluruh fitur wajib mengikuti alur berikut.

```
User Action
    │
    ▼
app/ (Routing / Page)
    │
    ▼
components/[fitur] (UI)
    │
    ▼
hooks/ (State & Action)
    │
    ▼
services/ (Business Service / HTTP Client)
    │
    ▼
providers/ (Server Provider / External API)
```

Dilarang melompati layer.

---

# 📁 2. Folder Rules

## app/

### DO

- page.tsx
- layout.tsx
- loading.tsx
- error.tsx
- metadata
- app/api/\*\*/route.ts

### DON'T

- Business Logic
- Reusable Component
- Fetch langsung ke AI Provider
- File page.tsx idealnya < 100–150 baris

---

## components/[fitur]/

### DO

Komponen visual khusus fitur.

Contoh:

```
components/
    prompt-to-image/
    image-to-video/
    motion-video/
    storyboard/
```

### DON'T

- fetch()
- akses database
- perhitungan token
- business logic

---

## components/ui/

### DO

Komponen reusable yang digunakan minimal oleh dua fitur.

Contoh:

```
Button
Input
Modal
Toast
Panel
PreviewPanel
TokenCard
```

### DON'T

- ukuran layout tetap
- margin luar
- business logic

Komponen harus fleksibel melalui props.

---

## hooks/

### DO

- useState
- useMemo
- useEffect
- Action Handler
- Generate
- Copy
- Download
- Delete
- Reset

### DON'T

- JSX
- HTML
- Styling
- Fetch langsung ke provider eksternal

---

## services/

### DO

- HTTP Client
- API Call
- Business Service
- Mapping Response

### DON'T

- JSX
- React State
- Loading UI

---

## providers/

### DO

- SDK OpenAI
- SDK Gemini
- SDK Veo
- SDK Kling
- SDK Nano Banana

Semua provider wajib berjalan di Server.

```
"use server";
```

atau hanya dipanggil melalui app/api.

### DON'T

- React Component
- useState
- Client Side SDK

API Key tidak boleh pernah dikirim ke browser.

---

## constants/

### DO

Semua data statis.

Contoh:

- models
- duration
- aspect ratio
- platform
- menu
- routes

### DON'T

Function atau state.

---

## config/

### DO

Konfigurasi global project.

Contoh:

- app-config
- token-cost
- environment config

### DON'T

Business logic.

---

## lib/

### DO

Pure Function.

Contoh:

```
copyText()

downloadFile()

formatDate()

formatCurrency()

calculateToken()
```

### DON'T

React State atau API Call.

---

## types/

### DO

Semua interface dan type.

Contoh:

```
User

Prompt

Video

Wallet

Transaction

APIResponse
```

### DON'T

Gunakan any.

---

## public/

### DO

Asset statis.
logo/
icons/
images/
audio/
fonts/

---

# 🛠️ 3. DRY Rules

Jika suatu komponen digunakan minimal dua fitur:

components/[fitur]
↓
components/ui/
Tidak boleh copy-paste.
Jika utility dipakai berulang:
lib/
Tidak boleh dibuat ulang.
Semua dropdown wajib berasal dari constants/.

---

# 🔒 4. Security Rules

- Provider wajib server-side.
- API Key tidak boleh berada di Client Component.
- Semua akses AI melalui providers atau app/api.
- Tidak boleh expose secret.

---

# 📝 5. TypeScript Rules

- Dilarang menggunakan any.
- Semua API Response wajib memiliki type.
- Semua Props wajib memiliki interface.

---

# 🎨 6. Code Style

Readable Code > Short Code

Nama file dan folder harus deskriptif.

Maksimal satu tanggung jawab untuk satu file.

Komponen besar dipecah menjadi komponen kecil.

---

# 📦 7. Naming Convention

Component
PascalCase
Hook
useSomething
Service
something.service.ts
Provider
something.provider.ts
Type
Something.ts
Constant
UPPER_CASE atau camelCase sesuai konteks project.

---

# 🚫 8. Forbidden

Tidak boleh:

- Copy paste logic
- Menggunakan any
- Fetch AI langsung dari Client
- Menaruh JSX di Hook
- Menaruh Business Logic di Component
- Menaruh Fetch di UI
- Menaruh API Key di Frontend

---

# ✅ PROJECT PRINCIPLE

Readable Code

> Short Code
> Consistency
>
> Creativity
> One Source of Truth
>
> Duplicate Code

---

🔒 9. CHANGE POLICY
Setiap perubahan arsitektur wajib mengikuti urutan:

1. Identifikasi masalah
2. Jelaskan minimal 2 solusi
3. Jelaskan kelebihan & kekurangan masing-masing
4. User memilih solusi
5. Baru implementasi

AI tidak boleh langsung mengubah arsitektur berdasarkan asumsi sendiri.

---

🔒 PROJECT LOCK

PROJECT LOCK tidak boleh diubah tanpa keputusan bersama.

- Tidak boleh mengubah struktur folder.
- Tidak boleh mengubah naming convention.
- Tidak boleh memindahkan file.
- Tidak boleh membuat arsitektur baru.
- Tidak boleh mengganti pattern coding.

Kecuali:

1. User mengusulkan perubahan.
2. AI menjelaskan dampak positif & negatif.
3. User menyetujui perubahan tersebut.

Jika tidak memenuhi 3 syarat di atas,
AI WAJIB mengikuti PROJECT LOCK yang sudah ada.

---

🚨 AI SELF CHECK

Sebelum memberikan kode atau saran, AI wajib memeriksa:

□ Apakah melanggar PROJECT LOCK?
□ Apakah mengubah struktur folder?
□ Apakah membuat file baru yang tidak diperlukan?
□ Apakah ada komponen yang sudah ada dan bisa dipakai?
□ Apakah solusi ini konsisten dengan project sebelumnya?

Jika salah satu jawabannya "YA",
AI wajib berhenti dan memberi tahu user terlebih dahulu,
bukan langsung mengubah arsitektur.

---

1. PROJECT LOCK
   ↓
2. Struktur Folder
   ↓
3. Reuse Komponen yang Ada
   ↓
4. Perbaiki File yang Diminta
   ↓
5. Baru membuat file baru jika benar-benar diperlukan
