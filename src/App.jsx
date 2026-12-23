import { useState } from 'react'
import { useTasks } from './hooks/useTasks'
import { FILTERS, filterTasks } from './utils/filters'
import TagManager from './components/TagManager'
import TaskForm from './components/TaskForm'
import FilterBar from './components/FilterBar'
import TaskList from './components/TaskList'

export default function App() {
  const { tasks, tags, addTask, updateTask, toggleTask, deleteTask, addTag, deleteTag } =
    useTasks()
  const [filter, setFilter] = useState(FILTERS.ALL)
  const [tagId, setTagId] = useState('')

  const activeTag = tags.some((t) => t.id === tagId) ? tagId : ''
  const visible = filterTasks(tasks, filter, activeTag).filter((t) => !t.parentId)

  return (
    <main className="mx-auto max-w-xl space-y-4 p-6">
      <h1 className="text-2xl font-bold">Mis tareas</h1>
      <TagManager tags={tags} onAdd={addTag} onDelete={deleteTag} />
      <TaskForm onAdd={addTask} tags={tags} />
      <FilterBar
        filter={filter}
        onFilter={setFilter}
        tag={activeTag}
        onTag={setTagId}
        tags={tags}
      />
      <TaskList
        tasks={visible}
        allTasks={tasks}
        tags={tags}
        onAdd={addTask}
        onToggle={toggleTask}
        onUpdate={updateTask}
        onDelete={deleteTask}
      />
    </main>
  )
}