import { DndContext, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { useBoardStore } from '../store/boardStore'
import Column from './Column'
import AddTaskForm from './AddTaskForm'

export default function Board() {
  const columns = useBoardStore((s) => s.columns)
  const tasks = useBoardStore((s) => s.tasks)
  const moveTask = useBoardStore((s) => s.moveTask)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } })
  )

  const tasksByStatus = (status) =>
    Object.values(tasks)
      .filter((t) => t.status === status)
      .sort((a, b) => a.createdAt - b.createdAt)

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (!over) return

    const activeTask = tasks[active.id]
    if (!activeTask) return

    // over.id is either a column id or another task id
    const overIsColumn = columns.some((c) => c.id === over.id)
    const newStatus = overIsColumn ? over.id : tasks[over.id]?.status

    if (newStatus && newStatus !== activeTask.status) {
      moveTask(active.id, newStatus)
    }
  }

  return (
    <div>
      <AddTaskForm />
      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4 px-1 -mx-1">
          {columns.map((col) => (
            <Column key={col.id} column={col} tasks={tasksByStatus(col.id)} />
          ))}
        </div>
      </DndContext>
    </div>
  )
}
