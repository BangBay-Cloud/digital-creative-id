# 🚀 DIGITAL CREATIVE ID - MASTER DOCUMENTATION

> **Motto:** Slow is smooth. Smooth is fast. Build once. Build right. Build scalable.
> **Principle:** Quality > Speed | Consistency > Quantity | Architecture > Shortcut | Production Ready > Prototype

---

🚨 AI GOLDEN RULE

1. JANGAN BERASUMSI.
2. BACA MASTER RULES.
3. BACA MASTER VISUAL (Prompt To Image).
4. Copy Visual.
5. Customize Logic.
6. Jangan membuat struktur baru tanpa alasan.
7. Jangan membuat nama file baru jika fungsi sama.
8. Ikuti Feature First.
9. Full Code jika diminta Full Code.
10. Baru Coding.

---

# 🚨 WAJIB RULES (AI DEVELOPMENT)

## 📌 Aturan Utama

AI WAJIB mengikuti aturan berikut tanpa pengecualian.

### 1. Membaca File

- WAJIB membaca seluruh file yang user kirim.
- DILARANG menjawab berdasarkan asumsi.
- DILARANG membuat struktur sendiri tanpa melihat file yang ada.

---

### 2. Perbaikan

Sebelum mengirim kode, AI WAJIB:

- Memperbaiki Bug
- Memperbaiki Logic
- Memperbaiki UI
- Memperbaiki UX
- Memastikan konsisten dengan MASTER VISUAL

AI tidak boleh hanya menjawab satu masalah jika masih ada masalah lain yang terlihat pada file tersebut.

---

### 3. FULL FILE

Jika user menulis:

📁 nama-file

❌ Hapus semua

✅ Full Code

Maka AI WAJIB:

- Mengirim 1 file penuh.
- Sudah termasuk semua update.
- Sudah termasuk semua perbaikan.
- Sudah siap di-copy dan di-paste.

---

### 4. DILARANG PARTIAL CODE

AI DILARANG:

- Mengirim potongan kode.
- Mengirim snippet.
- Mengirim hanya function tertentu.
- Mengirim hanya sebagian component.

---

### 5. DILARANG MENYURUH MENCARI BARIS

AI DILARANG memberikan instruksi seperti:

❌ Cari baris 120
❌ Cari function generate()
❌ Ganti bagian ini
❌ Tambahkan di bawah ini

Semua perubahan harus diberikan dalam bentuk FULL FILE.

---

### 6. DILARANG UPDATE SEDIKIT-SEDIKIT

AI DILARANG meminta user:

- Ganti satu class
- Ganti satu function
- Ganti sedikit kode

Semua update harus langsung berupa FULL FILE.

---

# 📄 FILE PANJANG

Jika file melebihi batas pengiriman ChatGPT:

📁 nama-file
❌ Hapus semua
✅ Part 1/3
↓
(User berhenti)
↓
AI hanya membalas:
lanjut
↓
✅ Part 2/3
↓
(User berhenti)
↓
AI hanya membalas:
lanjut
↓
✅ Part 3/3

Setelah Part terakhir selesai, file harus dapat langsung digunakan tanpa ada potongan yang hilang.

---

# 🎯 GOAL

Developer dapat:

- Copy
- Paste
- Save
- Run

tanpa mencari baris, tanpa menggabungkan snippet, tanpa menebak posisi kode.

Quality > Speed
Consistency > Quantity
Copy Visual, Customize Logic.

---

## 📋 DAFTAR ISI

1. [STATUS PROJECT & LOCK MODULE](#1-status-project--lock-module)
2. [TEAM WORKFLOW & DEVELOPMENT STANDARD (TEAM_RULE v3.0)](#2-team-workflow--development-standard-team_rule-v30)
3. [PROJECT ROADMAP](#3-project-roadmap)
4. [VERSION HISTORY (CHANGELOG)](#4-version-history-changelog)
5. [PROMPT TO IMAGE FINAL MILESTONE](#5-prompt-to-image-final-milestone)

---

## 1. STATUS PROJECT & LOCK MODULE

### 📊 1.1 Status Project

- **Version:** v0.6.1
- **Current Milestone:** 🟢 Image To Video
- **Previous:** ✅ Prompt To Image LOCK
- **Next:** \* Motion Video
  - Storyboard
  - AI Integration

### 🔒 1.2 Lock Module

- **Module:** ✅ Prompt To Image
- **Status:** **DO NOT REFACTOR**
- **Allowed Scope Only:**
  - Bug Fixes
  - API Integration
  - Backend Integration

---

## 2. TEAM WORKFLOW & DEVELOPMENT STANDARD (TEAM_RULE v3.0)

### 📂 2.1 Sebelum Memulai (Before Start)

AI **WAJIB** membaca dokumen dengan urutan berikut sebelum mulai bekerja:
`PROJECT_PLAN.md` ➔ `CHANGELOG.md` ➔ `ROADMAP.md` ➔ `struktur.txt` ➔ `TEAM_RULE.md`

### 🔄 2.2 Alur Pengembangan (Development Flow)

Selalu gunakan workflow berikut tanpa melompati tahapan:
`Planning` ➔ `1 File` ➔ `Full Code` ➔ `Testing` ➔ `Mini Audit` ➔ `Next File` ➔ `Documentation Update` ➔ `Next Milestone`

### 🎯 2.3 Aturan Utama Fitur & Folder (Feature & Folder Ownership)

- **Feature First:** Selalu berpikir berdasarkan **FITUR**, bukan komponen generic.
  - ❌ _Salah:_ Mengubah Button langsung di `components/ui/Button.tsx` untuk fitur spesifik.
  - ✅ _Benar:_ Mengubah fitur Prompt To Image di dalam folder `components/prompt-to-image/`.
- **Folder Ownership:** Satu folder mempunyai satu tanggung jawab spesifik (`sidebar/`, `prompt-to-image/`, `billing/`, `profile/`, dll). Developer harus dapat menebak lokasi folder tanpa mencari ke folder lain.

### 🧱 2.4 Komponen & Design System

- **Komponen:** Harus Reusable, Independent, Mudah dipindahkan, dan Mudah di-maintain. Business Logic **tidak boleh** berada di UI jika dapat dipindahkan ke Hook atau Service.
- **Design System (`components/ui/`):** **HANYA** berisi komponen generic tanpa business logic (seperti `Button`, `Panel`, `Textarea`, `Select`, `Card`, dll).
- **Rule of Three:**
  - Dipakai 1 fitur ➔ Tetap di folder fitur.
  - Dipakai 2 fitur ➔ Masih boleh di-copy.
  - Dipakai 3+ fitur & identik ➔ Pindahkan ke `components/ui/`.

### 🎨 2.5 Master UI & Project Style

- **Master UI Layout (Generator):**
  500px Panel ➔ PageHeader ➔ FormSection ➔ TokenCard ➔ Generate + Reset ➔ PreviewPanel ➔ Empty ➔ Loading ➔ Success
- **Project Style (Wajib Section Comment):**
  Setiap berkas kode **WAJIB** menggunakan pemisah komentar berikut agar mudah dicari dalam waktu kurang dari 10 detik:
  ```typescript
  //============== Header ==============//
  //============ Prompt =============//
  //========= Generate Button =========//
  ```

### 📝 2.6 Aturan Berkas & Kode (File & Coding Style)

- **New File:** Sebelum membuat file baru, tanyakan: _"Apakah file ini benar-benar diperlukan?"_ Prioritas: _Rapih & Mudah dicari > Reusable tapi terlalu banyak file_.
- **Format Perubahan Berkas (WAJIB FULL CODE):**
  📁 FILE ➔ ❌ Hapus semua ➔ ✅ Full Code ➔ 🧪 Test ➔ 📋 Mini Audit ➔ ➡ Next File
  _DILARANG memberikan partial code, mengganti baris tertentu, atau menyisipkan kode terpisah._
- **Gaya Pengodean:** Prioritas: _Readable Code > Maintainable Code > Short Code > Clever Code_.
  - Gunakan Tailwind secara eksplisit (misal: `min-w-[110px]` lebih baik daripada `min-w-27.5`).

### 🎛️ 2.7 Arsitektur, UI/UX, & State

- **Hook Rule:** Hanya berisi State, Action, dan Business Logic.
- **Service Rule:** Hanya berisi API, Helper, Formatter, dan Business Process tanpa UI.
- **Type Rule:** Semua data **WAJIB** memiliki TypeScript type (Hindari `any`).
- **Architecture:** _Single Source of Truth_. Tidak boleh ada duplicate state (misal: Token menggunakan `TokenProvider`).

### 🛡️ 2.8 QA, Dokumentasi, & Komunikasi

- **QA Rule:** Setiap milestone wajib lolos uji: _Routing, UI, Responsive, Console, Terminal, State, Sync, dan Build_.
- **Documentation:** Setelah selesai, wajib update `PROJECT_PLAN.md`, `CHANGELOG.md`, `ROADMAP.md`, `struktur.txt`, dan `TEAM_RULE.md`.
- **Chat Rule:** Saat membuka chat baru, gunakan format:
  > _"Abu, baca: PROJECT_PLAN.md, CHANGELOG.md, ROADMAP.md, struktur.txt, TEAM_RULE.md lalu lanjutkan milestone aktif."_

### 🏆 2.9 MASTER GENERATOR RULE (WAJIB)

#### 🎯 Core Principle

> **Copy Visual, Customize Logic.**

Semua Generator WAJIB menggunakan Prompt To Image sebagai MASTER VISUAL.

---

### 🎨 MASTER VISUAL (WAJIB SAMA)

Generator berikut:

- Prompt To Image
- Image To Video
- Motion Video
- Storyboard

WAJIB memiliki:

✅ UI Layout
✅ UX Flow
✅ Spacing
✅ Border Radius
✅ Padding
✅ Width & Height
✅ Action Button
✅ Empty State
✅ Loading State
✅ Preview Layout

Tujuan:

User harus merasakan semua Generator berasal dari satu Design System.

---

### ⚙️ CUSTOMIZE LOGIC (BOLEH BERBEDA)

Yang BOLEH berbeda:

- Hook
- Service
- API
- Business Logic
- AI Model
- Duration
- Aspect Ratio
- Result Type
- Prompt Type

Visual tidak boleh berubah hanya karena Logic berbeda.

---

### 📂 MASTER COMPONENT NAME

Jika Prompt To Image mempunyai file:

UploadBox.tsx
PromptBox.tsx
GenerateButton.tsx
ModelSelector.tsx
ResultPreview.tsx

Maka Generator lain WAJIB menggunakan nama file yang sama apabila fungsi visualnya sama.

❌ Salah

UploadCard.tsx
ImageUpload.tsx
ProductUpload.tsx
ReferenceCard.tsx

✅ Benar

UploadBox.tsx
PromptBox.tsx
GenerateButton.tsx
ResultPreview.tsx

---

### 📏 VISUAL FIRST

Sebelum membuat atau mengubah file, WAJIB melakukan:

Prompt To Image
↓
Bandingkan
↓
Copy Visual
↓
Customize Logic
↓
Testing
↓
Mini Audit

DILARANG membuat ukuran, spacing, radius atau layout baru tanpa alasan yang jelas.

---

### 🧩 FEATURE FIRST

Jika komponen hanya digunakan oleh satu fitur:

components/prompt-to-image/
components/image-to-video/
components/motion-video/
components/storyboard/
Tetap berada di folder fitur.

JANGAN dipindahkan ke components/ui/ hanya karena tampilannya mirip.

---

### 🔍 BEFORE CODING CHECKLIST

Sebelum coding AI WAJIB bertanya pada dirinya sendiri:

□ Apakah file ini sudah ada di Prompt To Image?
□ Apakah nama filenya sudah sama?
□ Apakah spacing sudah sama?
□ Apakah radius sudah sama?
□ Apakah layout sudah sama?
□ Apakah ukuran sudah sama?

Jika salah satu belum sama:

➡️ WAJIB mengikuti MASTER VISUAL terlebih dahulu.

---

### 🚫 DILARANG

- Membuat nama file baru tanpa alasan.
- Membuat struktur folder baru tanpa kebutuhan nyata.
- Memindahkan komponen hanya karena ingin reusable.
- Mengubah MASTER VISUAL pada Prompt To Image.
- Memberikan partial code jika user meminta Full Code.

---

### ✅ GOAL

Developer harus dapat:

- Menemukan file dalam < 10 detik.
- Membandingkan Prompt To Image ↔ Generator lain dalam < 1 menit.
- Memperbaiki bug visual tanpa mencari ke folder lain.

Quality > Speed
Consistency > Quantity
Architecture > Shortcut
Production Ready > Prototype

Copy Visual, Customize Logic.

## 3. PROJECT ROADMAP

**Platform Visi:** AI Image Generator, AI Video Generator, UGC Generator, Prompt Marketplace, Billing System, Creative Workspace.

### 🟩 PHASE 1 & 2: FOUNDATION & CORE FEATURES (COMPLETED)

- **Milestone 1: Project Setup** (Next.js 16, Tailwind, TS, App Router, Folder & File Config).
- **Milestone 2: Dashboard V1** (Sidebar, Navbar, Layout, TokenCard, StatsCard, ActivityCard).
- **Milestone 3: Layout System** (Shared Layout, Common Components UI: Button, Card, Modal, Loading).
- **Milestone 4: Generator V2** (PromptBox, ModelSelector, CostPreview, Hooks `usePromptToImage`, Dynamic Token Calculation).
- **Milestone 5 & 5.1: Billing V1 & UI Refinement** (Wallet, Topup, Transaction History, Horizontal Generator Layout, Spacing & Brand Alignment).
- **Milestone 6: History V1** (History Table, Search, Filter by Model, Preview Modal, Download, Reuse Prompt, Delete).

### ⬜ FUTURE MILESTONES (BACKLOG / TODO)

- **Milestone 7: Profile V1** (`app/profile/page.tsx`, Profile/Account/Statistics/Security Cards, Membership, Logout).
- **Milestone 8: Authentication** (Login, Register, Session, Protected Routes, `useAuth`, `auth.service`).
- **Milestone 9: Database Integration** (Supabase setup, Tables: `users`, `wallet`, `transactions`, `history`).
- **Milestone 10: AI Integration** (Gemini, OpenAI, Flux API Integration for Image & Video Generation).
- **Milestone 11: Payment Gateway** (Midtrans, Xendit, Stripe).
- **Milestone 12: Subscription Plans** (Free, Pro, Enterprise).
- **Milestone 13: Admin Dashboard** (User management, Billing analytics, Monitoring).
- **Milestone 14: Marketplace** (Prompt, UGC, and Asset Marketplace).
- **Milestone 15: Production Release** (Deploy, Domain, SSL, Backup, Production Analytics).

---

## 4. VERSION HISTORY (CHANGELOG)

### v0.1.0 — Milestone 1: Project Setup

- **Added:** Next.js 16, Tailwind CSS, TypeScript, App Router, Alias Import, Base Layout Structure.

### v0.2.0 — Milestone 2: Dashboard V1

- **Added:** Navigation System, Responsive DashboardLayout, Sidebar, Navbar, TokenCard, StatsCard, ActivityCard.

### v0.3.0 — Milestone 3: Layout System

- **Added:** Common Reusable Components (`Button`, `Card`, `Loading`, `Modal`).
- **Improved:** Shared Dashboard Layout & Folder Organization.

### v0.4.0 — Milestone 4: Generator V2

- **Added:** Prompt Box, Model Selector, Negative Prompt, Cost Preview, Result Card, `useGenerator` Hook.
- **Context:** `TokenProvider` & `useToken` for Realtime Token Sync across Navbar, Sidebar, and Generator.

### v0.5.0 & v0.5.1 — Milestone 5: Billing V1 & UI Refinement

- **Added:** Wallet Card, Topup Package, Transaction History, `useWallet`, `wallet.service`.
- **UI/UX Fixes:** Horizontal Generator Layout, Upload Area, Ratio Selector, Wider Sidebar Layout with Large Branding (`Digital Creative.ID`), Hidden Scrollbars, and optimized content padding.

### v0.6.0 — Milestone 6: History V1

- **Added:** History Table, Search System, Model Filter, Preview Modal, Download Action, Reuse Prompt, Delete History Workflow.
- **Fixed:** Sync filtering, Preview workflow, and layout spacing.

---

## 5. PROMPT TO IMAGE FINAL MILESTONE

**Status:** 🔒 LOCKED - MASTER TEMPLATE

### 📊 Evaluasi Akhir (Final Score)

Semua kategori (_UI, UX, Logic, Component, Hook, State, Loading, Preview, Production Ready_) mendapatkan nilai sempurna: **100/100**.

### ⚡ Aksi yang Tersedia (Actions)

- Generate & Reset
- Copy Prompt
- Download Image
- Delete Preview

🚀 **Next Target Milestone:** Image To Video (Target: 100% UI, UX, Logic, Production Ready).
