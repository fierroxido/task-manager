import { useState } from 'react'
import { STATUS } from '../utils/task'

export default function TaskItem({ task, tags, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)
  const done = task.status === STATUS.DONE
  const taskTags = tags.filter((t) => task.tagIds.includes(t.id))

  const save = () => {
    const res = draft.trim() ? onUpdate(task.id, { title: draft }) : { ok: false }
    if (!res.ok) setDraft(task.title)
    setEditing(false)
  }

  return (
    <li className="flex items-center gap-3 rounded border border-gray-200 px-3 py-2">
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

      <button onClick={() => onDelete(task.id)} className="text-red-500">
        ✕
      </button>
    </li>
  )
}