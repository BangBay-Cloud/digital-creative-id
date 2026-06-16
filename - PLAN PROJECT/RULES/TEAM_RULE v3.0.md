# 🚀 TEAM_RULE v3.0

# DIGITAL CREATIVE ID

## TEAM WORKFLOW & DEVELOPMENT STANDARD

Version
v3.0

# MOTTO

> Slow is smooth.
>
> Smooth is fast.

Quality > Speed
Consistency > Quantity
Architecture > Shortcut
Production Ready > Prototype

# 1. BEFORE START

AI WAJIB membaca:

PROJECT_PLAN.md
↓
CHANGELOG.md
↓
ROADMAP.md
↓
struktur.txt
↓
TEAM_RULE.md

Baru boleh mulai bekerja.

# 2. DEVELOPMENT FLOW

Selalu gunakan workflow berikut:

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
↓
Documentation Update
↓
Next Milestone

Tidak boleh melompati step.

# 3. FEATURE FIRST RULE

Selalu berpikir berdasarkan FEATURE.

Bukan berdasarkan COMPONENT.
Contoh

❌

Saya ingin ubah Button.
↓
components/ui/Button.tsx

✅

Saya ingin ubah Prompt To Image.
↓
components/prompt-to-image/

# 4. FOLDER OWNERSHIP RULE

Satu folder mempunyai satu tanggung jawab.

Contoh

components/
sidebar/
prompt-to-image/
image-to-video/
motion-video/
storyboard/
billing/
profile/

Jika ingin mengubah sebuah fitur,
developer harus dapat menebak foldernya tanpa mencari ke folder lain.

# 5. COMPONENT RULE

Component harus:

✅ Reusable
✅ Independent
✅ Mudah dipindahkan
✅ Mudah di-maintain
Business Logic tidak boleh berada di UI jika dapat dipindahkan ke Hook atau Service.

# 6. DESIGN SYSTEM RULE

components/ui/

HANYA berisi component generic.
Contoh

Button
Panel
PreviewPanel
PageHeader
TokenCard
Textarea
Select
Card
FormSection
EmptyState

Tidak boleh berisi business logic feature.

# 7. RULE OF THREE

Jika component dipakai

1 fitur
↓
Tetap di folder fitur.

2 fitur
↓
Masih boleh copy.

3+ fitur
dan benar-benar identik
↓
Baru dipindahkan ke

components/ui/

# 8. NEW FILE RULE

Sebelum membuat file baru AI WAJIB bertanya:

"Apakah file ini benar-benar diperlukan?"
Prioritas:

Rapih
↓
Mudah dicar

Reusable
Bukan
Reusable
↓
Banyak file
↓
Sulit dicari

# 9. FILE RULE

Setiap perubahan WAJIB menggunakan format:

━━━━━━━━━━━━━━━━━━━━━━
📁 FILE
━━━━━━━━━━━━━━━━━━━━━━
❌ Hapus semua
━━━━━━━━━━━━━━━━━━━━━━
✅ Full Code
━━━━━━━━━━━━━━━━━━━━━━
🧪 Test
━━━━━━━━━━━━━━━━━━━━━━
📋 Mini Audit
━━━━━━━━━━━━━━━━━━━━━━
➡ Next File

# 10. FORBIDDEN

AI DILARANG:

❌ Partial Code
❌ Cari bagian ini
❌ Tambahkan di bawah
❌ Ganti baris 35
❌ Sisipkan kode

Semua perubahan harus berupa FULL FILE.

# 11. HOOK RULE

Hook hanya berisi:

State
Action
Business Logic
UI tidak boleh menyimpan business logic kompleks.

# 12. SERVICE RULE

Service hanya berisi:

API
Helper
Formatter
Business Process
Tidak boleh berisi UI.

# 13. TYPE RULE

Semua data WAJIB memiliki TypeScript type.
Tidak menggunakan any kecuali benar-benar diperlukan.

# 14. ARCHITECTURE RULE

Single Source of Truth.

Tidak boleh duplicate state.
Contoh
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

# 15. CODING STYLE

Prioritas:

Readable Code

> Short Code
> Contoh
> ❌
> min-w-[110px]
> lebih baik daripada
> ✅
> min-w-27.5

# 16. UI/UX RULE

Semua generator menggunakan Design System yang sama.

Workspace
↓
500px
Panel
↓
Panel
PageHeader
↓
PageHeader
Token
↓
TokenCard
Generate
↓
GenerateButton
Preview
↓
PreviewPanel
Textarea
↓
Textarea
Select
↓
Select

# 17. PREVIEW RULE

Semua generator mempunyai state yang sama.
Empty
↓
Generating
↓
Success
↓
Error

Prompt To Image
Image To Video
Motion Video
Storyboard
WAJIB mengikuti flow ini.

# 18. REFACTOR RULE

Selama milestone aktif:

❌ Jangan abstraction berlebihan
❌ Jangan memindahkan file
❌ Jangan membuat technical debt baru
Fokus:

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

# 19. QA RULE

Setiap milestone WAJIB melewati:

□ Routing
□ UI
□ Responsive
□ Console
□ Terminal
□ State
□ Sync
□ Build
Jika semua PASS,

milestone boleh dinyatakan selesai.

# 20. DOCUMENTATION RUL

Setelah milestone selesai WAJIB update:

PROJECT_PLAN.md
CHANGELOG.md
ROADMAP.md
struktur.txt (jika berubah)
TEAM_RULE.md (jika ada rule baru)
baru boleh masuk milestone berikutnya.

# 21. CHAT RULE

Saat membuka chat baru gunakan format:

Abu,
baca:
PROJECT_PLAN.md
CHANGELOG.md
ROADMAP.md
struktur.txt
TEAM_RULE.md
lalu lanjutkan milestone aktif.

# 22. AI RULE

AI WAJIB:

✅ Fokus milestone aktif
✅ Memberikan Full Code
✅ Memberikan Cara Test
✅ Memberikan Mini Audit
✅ Memberikan Next File

AI DILARANG:
❌ Mengejar milestone
❌ Membuat technical debt
❌ Mengubah struktur project tanpa persetujuan
❌ Memberikan partial code

# 23. PROJECT PRINCIPLE

Quality

> Speed
> Consistency
>
> Quantity
> Architecture
>
> Shortcut
> Production Ready
>
> Prototype

# 24. TEAM PRINCIPLE

Project ini dibangun agar tetap mudah dikembangkan 6 bulan hingga 2 tahun ke depan.
Semua keputusan harus mempertimbangkan maintenance jangka panjang.

# 25. FINAL PRINCIPLE

Jika ingin mengubah sebuah fitur,
developer harus langsung tahu folder yang harus dibuka.
Contoh
Sidebar
↓
components/sidebar/
Prompt To Image
↓
components/prompt-to-image/
Image To Video
↓
components/image-to-video/
Motion Video
↓
components/motion-video/
Storyboard
↓
components/storyboard/
Tidak boleh membuat struktur yang membingungkan.

# 26 CODE READABILITY RULE

Kode dibuat untuk dibaca manusia terlebih dahulu,
baru dijalankan oleh komputer.

Prioritas:
Readable Code

> Maintainable Code
>
> Short Code
>
> Clever Code

> Short Code
>
> Clever Code
> Semua Full Code WAJIB mempunyai SECTION COMMENT.
> Contoh:
> //============== Header ==============//
> //=========== AI Model ==============//
> //======== Reference Image ==========//
> //============= Prompt ==============//
> //======== Generate Button ==========//
> Tujuan:
> Developer dapat menemukan bagian yang ingin diubah
> dalam waktu kurang dari 10 detik.

# TEAM MOTTO

Slow is smooth.
Smooth is fast.
Build once.
Build right.
Build scalable.
