import TaskItem from './TaskItem'

export default function TaskList({ tasks, ...handlers }) {
  if (tasks.length === 0) {
    return <p className="text-gray-500">No hay tareas para mostrar.</p>
  }
  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} {...handlers} />
      ))}
    </ul>
  )
}