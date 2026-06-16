# 🚀 DIGITAL CREATIVE ID - MASTER DOCUMENTATION

> **Motto:** Slow is smooth. Smooth is fast. Build once. Build right. Build scalable.
> **Principle:** Quality > Speed | Consistency > Quantity | Architecture > Shortcut | Production Ready > Prototype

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

---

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
