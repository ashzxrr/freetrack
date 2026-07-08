import { useState } from 'react'
import { useBoardStore } from '../store/boardStore'

export default function AddTaskForm() {
  const addTask = useBoardStore((s) => s.addTask)
  const [title, setTitle] = useState('')
  const [client, setClient] = useState('')
  const [rate, setRate] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    addTask({ title: title.trim(), client: client.trim(), rate })
    setTitle('')
    setClient('')
    setRate('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-2 bg-neutral-900 border border-neutral-800 rounded-xl p-3 mb-6"
    >
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nama task..."
        className="w-full sm:flex-1 sm:min-w-[160px] bg-neutral-800 text-sm text-neutral-100 rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-emerald-500"
      />
      <input
        value={client}
        onChange={(e) => setClient(e.target.value)}
        placeholder="Client (opsional)"
        className="w-full sm:w-40 bg-neutral-800 text-sm text-neutral-100 rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-emerald-500"
      />
      <input
        value={rate}
        onChange={(e) => setRate(e.target.value)}
        placeholder="Rate/jam (Rp)"
        type="number"
        className="w-full sm:w-36 bg-neutral-800 text-sm text-neutral-100 rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-emerald-500"
      />
      <button
        type="submit"
        className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-sm font-medium text-white rounded-lg px-4 py-2 transition-colors"
      >
        + Tambah
      </button>
    </form>
  )
}
