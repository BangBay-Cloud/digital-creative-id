IMAGE TO VIDEO

📁 components/motion-video/ResultPreview.tsx
❌ Hapus semua
✅ Full Code

📁 hooks/useStoryboard.ts
❌ Hapus semua
✅ Full Code

=============================================

📁 hooks/useStoryboard.ts

Tujuan:
Ubah dummy 4 scene
Generate storyboard dinamis
15s → 3-5 scene
30s → 5-8 scene
60s → 8-12 scene
Tambahkan struktur:
Scene
Duration
Visual
Camera
Motion
Dialog
Voice
CTA

📁 components/storyboard/ResultPreview.tsx

Tujuan:
Ubah dari:

# Scene 1

# Scene 2

menjadi Card UI:

━━━━━━━━━━━━━━━━━━━━━━
SCENE 01
Duration
Visual
Dialog
Camera
Motion
Voice
━━━━━━━━━━━━━━━━━━━━━━

📁 types/storyboard.ts

Buat type yang rapi:
Storyboard
Scene[]
Scene
Visual
Dialog
Camera
Motion
Voice
CTA
