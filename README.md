# FreeTrack

Kanban board + time tracker for freelancers — helps organize tasks, track work hours per client, and automatically calculate income estimates.

Built as a React learning project to strengthen portfolio skills, from scratch with no backend (all data stored in `localStorage`).

## ✨ Features

- **Kanban Board** — 3 columns (To Do / In Progress / Done) with drag & drop between columns and reorder within columns
- **Time Tracker** — Start/stop timer per task, work duration calculated automatically and remains accurate even when browser refreshes (calculated from timestamps, not regular counters)
- **Income Calculator** — Automatic income estimation from work duration × hourly rate
- **Client Summary** — Total work hours and total income per client, automatically grouped
- **Analytics Dashboard** — Bar chart of work hours for the last 7 days & pie chart of income per client
- **Persist Data** — All data automatically saved to `localStorage`, no loss on page refresh
- **Responsive** — Comfortable to use from mobile to desktop

## 🛠️ Tech Stack

- **React** (Vite)
- **Zustand** — state management + persist middleware
- **Tailwind CSS v4** — styling
- **@dnd-kit** — drag and drop
- **Recharts** — data visualization

## 📸 Preview

_(Add screenshots of board, time tracker, and analytics here)_

## 🚀 Run Locally

```bash
git clone <repo-url>
cd freetrack
npm install
npm run dev
```

Open `http://localhost:5173`

## 📁 Project Structure

```
src/
  store/
    boardStore.js       # State management (tasks, columns, time tracking)
  components/
    Board.jsx           # DndContext + render columns
    Column.jsx          # Droppable area per column
    TaskCard.jsx        # Draggable card + timer + income
    AddTaskForm.jsx     # Form to add task
    ClientSummary.jsx   # Summary of total hours & income per client
    Analytics.jsx       # Bar chart & pie chart
  App.jsx
```

## 💡 Why This Project

Built to sharpen React skills beyond the primary stack (Laravel/PHP), with focus on:
- Scalable state management (Zustand)
- Smooth drag and drop interactions
- Data persistence without backend
- Data visualization with Recharts
- Responsive design from mobile to desktop

## 🗺️ Future Roadmap

- [ ] Backend + database (to enable multi-device usage)
- [ ] Export income reports to PDF/Excel
- [ ] Filter analytics by custom date range
- [ ] Multi-board / project support

## 📄 License

MIT
