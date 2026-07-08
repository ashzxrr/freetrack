import { useMemo } from 'react'
import { useBoardStore } from '../store/boardStore'

const formatTime = (seconds) => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  return `${hours}j ${minutes}m`
}

export default function ClientSummary() {
  const tasks = useBoardStore((s) => s.tasks)

  const sortedClients = useMemo(() => {
    // Group tasks by client
    const clientGroups = Object.values(tasks).reduce((acc, task) => {
      const clientName = task.client || 'Tanpa Client'
      if (!acc[clientName]) {
        acc[clientName] = {
          totalSeconds: 0,
          totalIncome: 0,
        }
      }
      acc[clientName].totalSeconds += task.totalSeconds || 0
      if (task.rate > 0) {
        acc[clientName].totalIncome += Math.floor(
          ((task.totalSeconds || 0) / 3600) * task.rate
        )
      }
      return acc
    }, {})

    return Object.entries(clientGroups).sort(([nameA], [nameB]) => {
      if (nameA === 'Tanpa Client') return 1
      if (nameB === 'Tanpa Client') return -1
      return nameA.localeCompare(nameB)
    })
  }, [tasks])

  if (sortedClients.length === 0) {
    return null
  }

  return (
    <div className="mt-8">
      <h2 className="text-sm font-semibold text-neutral-300 mb-3">Ringkasan Client</h2>
      <div className="bg-neutral-900 rounded-xl p-4 border border-neutral-800">
        <div className="space-y-2">
          {sortedClients.map(([clientName, { totalSeconds, totalIncome }]) => (
            <div
              key={clientName}
              className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <div className="flex-1">
                <p className="text-sm font-medium text-neutral-100">{clientName}</p>
                <p className="text-xs text-neutral-300 mt-0.5">{formatTime(totalSeconds)}</p>
              </div>
              <p className="text-sm font-medium text-emerald-400">
                Rp {totalIncome.toLocaleString('id-ID')}
              </p>
            </div>
          ))}
        </div>

        {sortedClients.length > 1 && (
          <div className="mt-3 pt-3 border-t border-neutral-700 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-neutral-200">Total</p>
              <p className="text-xs text-neutral-300 mt-0.5">
                {formatTime(sortedClients.reduce((sum, [, data]) => sum + data.totalSeconds, 0))}
              </p>
            </div>
            <p className="text-sm font-semibold text-emerald-400">
              Rp{' '}
              {sortedClients
                .reduce((sum, [, data]) => sum + data.totalIncome, 0)
                .toLocaleString('id-ID')}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}