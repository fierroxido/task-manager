import { useLocalStorage } from './useLocalStorage'
import { createTask, createTag, normalize, STATUS } from '../utils/task'

const DUP_TASK = 'Ya existe una tarea con ese título'

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage('tasks', [])
  const [tags, setTags] = useLocalStorage('tags', [])

  const addTask = (data) => {
    const title = normalize(data.title)
    const parentId = data.parentId ?? null
    if (!title) return { ok: false, error: 'Escribe un título' }
    if (tasks.some((t) => t.parentId === parentId && normalize(t.title) === title))
      return { ok: false, error: DUP_TASK }
    setTasks((prev) => [createTask({ ...data, parentId }), ...prev])
    return { ok: true }
  }

  const updateTask = (id, changes) => {
    if (changes.title !== undefined) {
      const me = tasks.find((t) => t.id === id)
      const title = normalize(changes.title)
      if (
        tasks.some(
          (t) => t.id !== id && t.parentId === me.parentId && normalize(t.title) === title
        )
      )
        return { ok: false, error: DUP_TASK }
    }
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)))
    return { ok: true }
  }

  const toggleTask = (id) =>
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === STATUS.DONE ? STATUS.TODO : STATUS.DONE }
          : t
      )
    )

  const deleteTask = (id) =>
    setTasks((prev) => {
      const ids = new Set([id])
      let added = true
      while (added) {
        added = false
        for (const t of prev) {
          if (t.parentId && ids.has(t.parentId) && !ids.has(t.id)) {
            ids.add(t.id)
            added = true
          }
        }
      }
      return prev.filter((t) => !ids.has(t.id))
    })

  const addTag = (name) => {
    const n = normalize(name)
    if (!n) return { ok: false, error: 'Escribe un nombre' }
    if (tags.some((t) => normalize(t.name) === n))
      return { ok: false, error: 'Esa etiqueta ya existe' }
    setTags((prev) => [...prev, createTag(name)])
    return { ok: true }
  }

  const deleteTag = (id) => {
    setTags((prev) => prev.filter((t) => t.id !== id))
    setTasks((prev) =>
      prev.map((t) => ({ ...t, tagIds: t.tagIds.filter((x) => x !== id) }))
    )
  }

  return { tasks, tags, addTask, updateTask, toggleTask, deleteTask, addTag, deleteTag }
}