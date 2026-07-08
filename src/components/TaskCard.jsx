import { useEffect, useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useBoardStore } from '../store/boardStore'

const formatTime = (seconds) => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export default function TaskCard({ task }) {
  const deleteTask = useBoardStore((s) => s.deleteTask)
  const startTracking = useBoardStore((s) => s.startTracking)
  const stopTracking = useBoardStore((s) => s.stopTracking)
  const [currentTime, setCurrentTime] = useState(0)

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id })

  useEffect(() => {
    if (!task.isTracking) return

    const interval = setInterval(() => {
      const lastSession = task.sessions?.[task.sessions.length - 1]
      if (lastSession && !lastSession.end) {
        const elapsed = Math.floor((Date.now() - lastSession.start) / 1000)
        setCurrentTime(elapsed)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [task.isTracking, task.sessions])

  const displaySeconds =
    task.isTracking && task.sessions?.length > 0
      ? task.totalSeconds + currentTime
      : task.totalSeconds || 0

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="group bg-neutral-800 border border-neutral-700 rounded-lg p-3 mb-2 cursor-grab active:cursor-grabbing hover:border-neutral-500 transition-colors"
    >
      <div className="flex justify-between items-start gap-2">
        <p className="text-sm font-medium text-neutral-100 break-words flex-1">{task.title}</p>
        <button
          onClick={(e) => {
            e.stopPropagation()
            deleteTask(task.id)
          }}
          className="opacity-0 group-hover:opacity-100 text-neutral-500 hover:text-red-400 text-xs transition-opacity"
        >
          ✕
        </button>
      </div>
      {task.client && (
        <p className="text-xs text-neutral-300 mt-1 break-words">👤 {task.client}</p>
      )}
      {task.rate > 0 && (
        <p className="text-xs text-emerald-400 mt-0.5">
          Rp {task.rate.toLocaleString('id-ID')}/hour
        </p>
      )}

      <div className="mt-3 pt-3 border-t border-neutral-700 flex items-center justify-between gap-2">
        <p className="text-xs font-mono text-neutral-300">
          {formatTime(displaySeconds)}
        </p>
        <button
          onClick={(e) => {
            e.stopPropagation()
            if (task.isTracking) {
              stopTracking(task.id)
            } else {
              startTracking(task.id)
            }
          }}
          className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
            task.isTracking
              ? 'bg-red-600 hover:bg-red-700 text-white border border-red-500'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-500'
          }`}
        >
          {task.isTracking ? '⏸ Stop' : '▶ Start'}
        </button>
      </div>

      {task.rate > 0 && (
        <p className="text-xs text-emerald-400 mt-2">
          💰 Rp {Math.floor((displaySeconds / 3600) * task.rate).toLocaleString('id-ID')}
        </p>
      )}
    </div>
  )
}
