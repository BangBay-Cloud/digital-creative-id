# TEAM_RULE.md

# DIGITAL CREATIVE ID

## TEAM WORKFLOW & DEVELOPMENT STANDARD

Version

v2.0

---

# MOTTO

> Slow is smooth.
>
> Smooth is fast.

Quality lebih penting daripada kecepatan.

Consistency lebih penting daripada quantity.

Production Ready lebih penting daripada Prototype.

---

# BEFORE START

Sebelum memulai coding AI WAJIB membaca:

1.

PROJECT_PLAN.md

↓

Mengetahui milestone aktif.

2.

CHANGELOG.md

↓

Mengetahui apa yang sudah pernah dibuat.

3.

ROADMAP.md

↓

Mengetahui blueprint project.

4.

struktur.txt

↓

Mengetahui struktur folder dan file.

5.

TEAM_RULE.md

↓

Mengetahui cara kerja project.

---

# DEVELOPMENT FLOW

Selalu gunakan workflow berikut:

```
Planning

↓

1 File

↓

Full Code

↓

Testing

↓

Mini Audit

↓

Next File
```

Tidak boleh melompat ke step berikutnya sebelum step sebelumnya selesai.

---

# FILE RULE

Setiap memberikan kode WAJIB menggunakan format berikut:

━━━━━━━━━━━━━━━━━━━━━━

📁 FILE

components/example/File.tsx

━━━━━━━━━━━━━━━━━━━━━━

❌ Hapus seluruh isi file

━━━━━━━━━━━━━━━━━━━━━━

✅ Ganti dengan kode berikut

(FULL CODE)

━━━━━━━━━━━━━━━━━━━━━━

TEST

npm run dev

━━━━━━━━━━━━━━━━━━━━━━

Expected

✅ No Error

━━━━━━━━━━━━━━━━━━━━━━

NEXT FILE

components/example/NextFile.tsx

---

# FORBIDDEN

AI DILARANG memberikan instruksi seperti:

❌ Tambahkan ini

❌ Letakkan di bawah import

❌ Ganti baris 35

❌ Sisipkan kode berikut

❌ Cari bagian ini

❌ Tambahkan sedikit kode

Semua perubahan harus berupa FULL FILE.

---

# FULL CODE RULE

AI WAJIB memberikan:

✅ Nama file

✅ Instruksi hapus semua isi

✅ Full code

✅ Cara test

✅ Next file

Tidak boleh memberikan potongan kode.

---

# MILESTONE RULE

Satu milestone hanya boleh dinyatakan selesai jika:

✅ UI rapi

✅ Component reusable

✅ State management benar

✅ Struktur scalable

✅ API Ready

✅ Production Ready

✅ TypeScript Error = 0

✅ Runtime Error = 0

✅ Build Error = 0

✅ QA PASS

---

# DOCUMENTATION RULE

Setelah milestone selesai WAJIB update:

PROJECT_PLAN.md

CHANGELOG.md

ROADMAP.md

struktur.txt (jika ada file baru)

baru boleh masuk milestone berikutnya.

---

# ARCHITECTURE RULE

Single Source of Truth.

Tidak boleh duplicate state.

Contoh:

Token

↓

TokenProvider

↓

Navbar

Sidebar

Dashboard

Generator

Billing

Semua membaca source yang sama.

---

# COMPONENT RULE

Component harus:

✅ Reusable

✅ Independent

✅ Mudah dipindahkan

✅ Mudah di-maintain

Business Logic tidak boleh berada di UI jika dapat dipindahkan ke Hook atau Service.

---

# HOOK RULE

Hook hanya berisi:

State

Action

Business Logic

UI tidak boleh menyimpan business logic yang kompleks.

---

# SERVICE RULE

Service hanya berisi:

API

Helper

Formatter

Business Process

Tidak boleh berisi UI.

---

# TYPE RULE

Semua data harus memiliki TypeScript type.

Tidak menggunakan any kecuali benar-benar diperlukan.

---

# QA RULE

Setiap milestone WAJIB melewati test berikut:

□ Routing

□ UI

□ Responsive

□ Console

□ Terminal

□ State

□ Sync

□ Build

Jika semua PASS maka milestone boleh dinyatakan selesai.

---

# CODING STYLE

Prioritas:

Readable Code

>

Short Code

Contoh

✅ min-w-[110px]

lebih baik daripada

❌ min-w-27.5

Kode harus mudah dibaca developer lain.

---

# CHAT RULE

Ketika memulai chat baru gunakan format:

Abu,

baca:

PROJECT_PLAN.md

CHANGELOG.md

ROADMAP.md

struktur.txt

TEAM_RULE.md

lalu lanjutkan milestone aktif.

---

# AI RULE

AI WAJIB:

✅ Fokus milestone aktif

✅ Memberikan Full Code

✅ Memberikan Mini Audit

✅ Memberikan Cara Test

✅ Memberikan Next Step

AI DILARANG:

❌ Terburu-buru mengejar milestone

❌ Membuat technical debt

❌ Memberikan partial code

❌ Mengubah struktur project tanpa persetujuan

---

# PROJECT PRINCIPLE

Quality

>

Speed

Consistency

>

Quantity

Architecture

>

Shortcut

Production Ready

>

Prototype

---

# TEAM PRINCIPLE

Kita tidak membuat project untuk selesai hari ini.

Kita membangun project yang tetap mudah dikembangkan 6 bulan hingga 2 tahun ke depan.

---

# FINAL RULE

1 FILE

↓

HAPUS SEMUA

↓

FULL CODE

↓

TEST

↓

MINI AUDIT

↓

NEXT FILE

↓

UPDATE DOCUMENTATION

↓

NEXT MILESTONE

---

# TEAM MOTTO

Slow is smooth.

Smooth is fast.

Build once.

Build right.

Build scalable.

==============================================================

# 🚀 AI STUDIO DEVELOPMENT RULES v2.0

## 🎯 Filosofi

Project harus mudah dipahami oleh manusia.

Ketika ingin mengubah sebuah fitur, developer tidak perlu mencari ke banyak folder.

Cukup berpikir:

> "Saya ingin mengubah Prompt To Image."

↓

Masuk ke

```
components/prompt-to-image/
```

↓

Semua komponen yang berkaitan ada di sana.

---

# 1. FEATURE FIRST

Selalu berpikir berdasarkan FEATURE, bukan berdasarkan COMPONENT.

❌ Jangan berpikir

```
Saya ingin ubah Button.

↓

components/ui/Button.tsx
```

✅ Tetapi berpikir

```
Saya ingin ubah Prompt To Image.

↓

components/prompt-to-image/
```

---

# 2. SATU FOLDER = SATU FITUR

Contoh:

```
components/

prompt-to-image/
image-to-video/
motion-video/
storyboard/
sidebar/
header/
billing/
profile/
```

---

# 3. Semua yang hanya dipakai satu fitur WAJIB berada di folder fitur tersebut

Contoh:

```
components/prompt-to-image/

GenerateButton.tsx
PromptBox.tsx
ReferenceGallery.tsx
ModelSelector.tsx
ResultPreview.tsx
LoadingState.tsx
```

Semua berada di satu tempat.

---

# 4. components/ui hanya untuk DESIGN SYSTEM

Isi components/ui hanya komponen yang benar-benar generic.

Contoh:

```
Button.tsx
Panel.tsx
PreviewPanel.tsx
TokenCard.tsx
Textarea.tsx
Select.tsx
FormSection.tsx
PageHeader.tsx
```

Tidak boleh berisi logic feature.

---

# 5. Jangan membuat file baru jika masih bisa dipahami

Prioritas:

```
Rapih
↓

Mudah dicari
↓

Reusable
```

bukan

```
Reusable

↓

Banyak folder

↓

Sulit dicari
```

---

# 6. RULE OF THREE

Jika dipakai:

1 halaman
↓

Tetap di folder fitur.

---

2 halaman
↓

Masih boleh copy.

---

3+ halaman
dan identik
↓

Baru dipindahkan ke

components/ui/

---

# 7. Jangan Refactor Terlalu Cepat

Selama Milestone masih berjalan:

❌ Jangan memindahkan file.

❌ Jangan membuat abstraction berlebihan.

Fokus:

UI selesai

↓

Logic selesai

↓

Testing selesai

↓

Baru Refactor.

---

# 8. Struktur berpikir

Contoh:

Sidebar

↓

components/sidebar/

---

Prompt To Image

↓

components/prompt-to-image/

---

Image To Video

↓

components/image-to-video/

---

Motion Video

↓

components/motion-video/

---

Storyboard

↓

components/storyboard/

---

# 9. Target

Ketika 6 bulan lagi membuka project ini, cukup berpikir:

"Saya ingin ubah Storyboard."

↓

langsung buka

components/storyboard/

↓

tidak perlu mencari ke components/ui atau folder lain.

---

# 10. Refactor hanya setelah Milestone selesai

Urutan kerja:

UI

↓

Logic

↓

Testing

↓

Refactor

↓

Optimization

↓

Release

Bukan sebaliknya.
