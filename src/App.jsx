import Board from './components/Board'
import ClientSummary from './components/ClientSummary'
import Analytics from './components/Analytics'

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <header className="mb-8">
          <h1 className="text-2xl font-bold">FreeTrack</h1>
          <p className="text-sm text-neutral-400">Kanban board + time tracker for freelancers</p>
        </header>
        <div className="space-y-8">
          <Board />
          <ClientSummary />
          <Analytics />
        </div>
      </div>
    </div>
  )
}
