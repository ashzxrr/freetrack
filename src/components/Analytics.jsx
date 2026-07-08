import { useMemo } from 'react'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useBoardStore } from '../store/boardStore'

const COLORS = ['#10b981', '#8b5cf6', '#3b82f6', '#ec4899', '#f59e0b', '#06b6d4', '#6366f1']

export default function Analytics() {
  const tasks = useBoardStore((s) => s.tasks)

  const { dailyHours, incomeByClient } = useMemo(() => {
    const allTasks = Object.values(tasks)

    // Dataset 1: Jam kerja per hari (7 hari terakhir)
    const dailyData = {}
    const today = new Date()

    // Initialize 7 last days
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}`
      dailyData[dateStr] = 0
    }

    // Aggregate sessions into daily data
    allTasks.forEach((task) => {
      if (task.sessions && Array.isArray(task.sessions)) {
        task.sessions.forEach((session) => {
          if (session.end && session.start) {
            const sessionDate = new Date(session.start)
            const dateStr = `${String(sessionDate.getDate()).padStart(2, '0')}/${String(sessionDate.getMonth() + 1).padStart(2, '0')}`

            if (dailyData.hasOwnProperty(dateStr)) {
              const durationSeconds = Math.floor((session.end - session.start) / 1000)
              const durationHours = durationSeconds / 3600
              dailyData[dateStr] += durationHours
            }
          }
        })
      }
    })

    const dailyHours = Object.entries(dailyData).map(([date, hours]) => ({
      date,
      hours: parseFloat(hours.toFixed(2)),
    }))

    // Dataset 2: Income per client
    const clientIncome = {}
    allTasks.forEach((task) => {
      const clientName = task.client || 'Tanpa Client'
      if (!clientIncome[clientName]) {
        clientIncome[clientName] = 0
      }
      if (task.rate > 0) {
        clientIncome[clientName] += Math.floor(((task.totalSeconds || 0) / 3600) * task.rate)
      }
    })

    const incomeByClient = Object.entries(clientIncome)
      .map(([name, value]) => ({
        name,
        value,
      }))
      .sort((a, b) => {
        if (a.name === 'Tanpa Client') return 1
        if (b.name === 'Tanpa Client') return -1
        return b.value - a.value
      })

    return { dailyHours, incomeByClient }
  }, [tasks])

  const hasData = dailyHours.some((d) => d.hours > 0) || incomeByClient.some((d) => d.value > 0)

  if (!hasData) {
    return (
      <div className="mt-8">
        <h2 className="text-sm font-semibold text-neutral-300 mb-3">Analytics</h2>
        <div className="bg-neutral-900 rounded-xl p-4 border border-neutral-800">
          <p className="text-xs text-neutral-400">Belum ada data</p>
        </div>
      </div>
    )
  }

  return (
    <div className="mt-8">
      <h2 className="text-sm font-semibold text-neutral-300 mb-3">Analytics</h2>
      <div className="bg-neutral-900 rounded-xl p-4 border border-neutral-800">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Bar Chart: Jam kerja per hari */}
          <div className="mb-4 md:mb-0">
            <h3 className="text-xs font-medium text-neutral-300 mb-3">Jam Kerja (7 Hari Terakhir)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={dailyHours}>
                <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
                <XAxis dataKey="date" stroke="#737373" tick={{ fontSize: 12 }} />
                <YAxis stroke="#737373" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#262626',
                    border: '1px solid #404040',
                    borderRadius: '6px',
                  }}
                  formatter={(value) => [`${value}j`, 'Jam']}
                  labelStyle={{ color: '#d4d4d4' }}
                />
                <Bar dataKey="hours" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart: Income per client */}
          <div className="mb-4 md:mb-0">
            <h3 className="text-xs font-medium text-neutral-300 mb-3">Income Per Client</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={incomeByClient}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: Rp ${value.toLocaleString('id-ID')}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {incomeByClient.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#262626',
                    border: '1px solid #404040',
                    borderRadius: '6px',
                  }}
                  formatter={(value) => `Rp ${value.toLocaleString('id-ID')}`}
                  labelStyle={{ color: '#d4d4d4' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
