import { useState } from 'react'
import { STATUS } from '../utils/task'

export default function TaskItem(props) {
  const { task, tags, allTasks, onToggle, onUpdate, onDelete, onAdd } = props
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)
  const [adding, setAdding] = useState(false)
  const [sub, setSub] = useState('')
  const [error, setError] = useState('')

  const done = task.status === STATUS.DONE
  const taskTags = tags.filter((t) => task.tagIds.includes(t.id))
  const children = allTasks.filter((t) => t.parentId === task.id)

  const save = () => {
    const res = draft.trim() ? onUpdate(task.id, { title: draft }) : { ok: false }
    if (!res.ok) setDraft(task.title)
    setEditing(false)
  }

  const addSub = () => {
    const res = onAdd({ title: sub, parentId: task.id })
    if (!res.ok) return setError(res.error)
    setSub('')
    setError('')
    setAdding(false)
  }

  return (
    <li className="space-y-2">
      <div className="flex items-center gap-3 rounded border border-gray-200 px-3 py-2">
        <input type="checkbox" checked={done} onChange={() => onToggle(task.id)} />

        {editing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => e.key === 'Enter' && save()}
            className="flex-1 rounded border border-gray-300 px-2 py-1"
          />
        ) : (
          <div className="flex-1">
            <span
              onDoubleClick={() => setEditing(true)}
              className={`cursor-text ${done ? 'text-gray-400 line-through' : ''}`}
            >
              {task.title}
            </span>
            <div className="mt-1 flex flex-wrap gap-1">
              {taskTags.map((tag) => (
                <span
                  key={tag.id}
                  className="rounded bg-blue-100 px-2 text-xs text-blue-700"
                >
                  #{tag.name}
                </span>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={() => setAdding(!adding)}
          className="text-blue-600"
          aria-label="Agregar subtarea"
        >
          +
        </button>
        <button onClick={() => onDelete(task.id)} className="text-red-500">
          ✕
        </button>
      </div>

      {adding && (
        <div className="ml-6">
          <input
            autoFocus
            value={sub}
            onChange={(e) => setSub(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') addSub()
              if (e.key === 'Escape') setAdding(false)
            }}
            placeholder="Subtarea (Enter para agregar)"
            className="w-full rounded border border-gray-300 px-2 py-1 text-sm"
          />
          {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
      )}

      {children.length > 0 && (
        <ul className="ml-6 space-y-2 border-l border-gray-200 pl-3">
          {children.map((child) => (
            <TaskItem key={child.id} {...props} task={child} />
          ))}
        </ul>
      )}
    </li>
  )
}