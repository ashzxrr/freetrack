import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const COLUMNS = [
  { id: 'todo', title: 'To Do' },
  { id: 'inprogress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
]

const uid = () => Math.random().toString(36).slice(2, 10)

export const useBoardStore = create(
  persist(
    (set, get) => ({
      columns: COLUMNS,
      tasks: {
        // id: { id, title, client, rate, status, createdAt, isTracking, sessions, totalSeconds }
      },

      addTask: ({ title, client, rate }) => {
        const id = uid()
        set((state) => ({
          tasks: {
            ...state.tasks,
            [id]: {
              id,
              title,
              client: client || '',
              rate: Number(rate) || 0,
              status: 'todo',
              createdAt: Date.now(),
              isTracking: false,
              sessions: [],
              totalSeconds: 0,
            },
          },
        }))
      },

      updateTask: (id, updates) => {
        set((state) => ({
          tasks: { ...state.tasks, [id]: { ...state.tasks[id], ...updates } },
        }))
      },

      deleteTask: (id) => {
        set((state) => {
          const tasks = { ...state.tasks }
          delete tasks[id]
          return { tasks }
        })
      },

      moveTask: (id, newStatus) => {
        set((state) => ({
          tasks: {
            ...state.tasks,
            [id]: { ...state.tasks[id], status: newStatus },
          },
        }))
      },

      startTracking: (id) => {
        set((state) => {
          const task = state.tasks[id]
          if (!task) return state
          return {
            tasks: {
              ...state.tasks,
              [id]: {
                ...task,
                isTracking: true,
                sessions: [
                  ...task.sessions,
                  { start: Date.now(), end: null },
                ],
              },
            },
          }
        })
      },

      stopTracking: (id) => {
        set((state) => {
          const task = state.tasks[id]
          if (!task || !task.isTracking) return state
          
          const sessions = [...task.sessions]
          const lastSession = sessions[sessions.length - 1]
          if (lastSession && !lastSession.end) {
            const duration = Math.floor((Date.now() - lastSession.start) / 1000)
            sessions[sessions.length - 1] = {
              ...lastSession,
              end: Date.now(),
            }
            return {
              tasks: {
                ...state.tasks,
                [id]: {
                  ...task,
                  isTracking: false,
                  sessions,
                  totalSeconds: task.totalSeconds + duration,
                },
              },
            }
          }
          return state
        })
      },

      tasksByStatus: (status) => {
        return Object.values(get().tasks)
          .filter((t) => t.status === status)
          .sort((a, b) => a.createdAt - b.createdAt)
      },
    }),
    { name: 'freetrack-board' }
  )
)
