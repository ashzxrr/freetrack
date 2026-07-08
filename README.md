# FreeTrack

Kanban board + time tracker buat freelancer — bantu ngatur task, ngelacak jam kerja per client, dan ngitung estimasi income secara otomatis.

Dibangun sebagai project belajar React sambil nambah portofolio, dari nol tanpa backend (semua data tersimpan di `localStorage`).

## ✨ Fitur

- **Kanban Board** — 3 kolom (To Do / In Progress / Done) dengan drag & drop antar kolom dan reorder dalam kolom
- **Time Tracker** — Start/stop timer per task, durasi kerja terhitung otomatis dan tetap akurat walau browser di-refresh (dihitung dari timestamp, bukan counter biasa)
- **Income Calculator** — Estimasi pendapatan otomatis dari durasi kerja × rate per jam
- **Ringkasan Client** — Total jam kerja dan total income per client, tergroup otomatis
- **Analytics Dashboard** — Bar chart jam kerja 7 hari terakhir & pie chart income per client
- **Persist Data** — Semua data tersimpan otomatis di `localStorage`, gak hilang saat refresh
- **Responsive** — Nyaman dipakai dari mobile sampai desktop

## 🛠️ Tech Stack

- **React** (Vite)
- **Zustand** — state management + persist middleware
- **Tailwind CSS v4** — styling
- **@dnd-kit** — drag and drop
- **Recharts** — data visualization

## 📸 Preview

_(tambahkan screenshot board, time tracker, dan analytics di sini)_

## 🚀 Menjalankan Secara Lokal

```bash
git clone <repo-url>
cd freetrack
npm install
npm run dev
```

Buka `http://localhost:5173`

## 📁 Struktur Project

```
src/
  store/
    boardStore.js       # State management (tasks, columns, time tracking)
  components/
    Board.jsx           # DndContext + render kolom
    Column.jsx          # Droppable area per kolom
    TaskCard.jsx         # Draggable card + timer + income
    AddTaskForm.jsx       # Form tambah task
    ClientSummary.jsx    # Ringkasan total jam & income per client
    Analytics.jsx         # Bar chart & pie chart
  App.jsx
```

## 💡 Kenapa Project Ini

Dibangun buat mengasah kemampuan React di luar stack utama (Laravel/PHP), dengan fokus ke:
- State management yang scalable (Zustand)
- Drag and drop interaction yang smooth
- Data persistence tanpa backend
- Data visualization dengan Recharts
- Responsive design dari mobile ke desktop

## 🗺️ Roadmap Selanjutnya

- [ ] Backend + database (biar bisa dipakai multi-device)
- [ ] Export laporan income ke PDF/Excel
- [ ] Filter analytics by custom date range
- [ ] Multi-board / project support

## 📄 License

MIT
