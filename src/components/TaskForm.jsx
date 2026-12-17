import { useState } from 'react'

export default function TaskForm({ onAdd, tags }) {
  const [title, setTitle] = useState('')
  const [selected, setSelected] = useState([])
  const [error, setError] = useState('')

  const toggleTag = (id) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )

  const handleSubmit = (e) => {
    e.preventDefault()
    const tagIds = selected.filter((id) => tags.some((t) => t.id === id))
    const res = onAdd({ title, tagIds })
    if (!res.ok) return setError(res.error)
    setTitle('')
    setSelected([])
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div className="flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nueva tarea..."
          className="flex-1 rounded border border-gray-300 px-3 py-2"
        />
        <button className="rounded bg-blue-600 px-4 py-2 text-white">Agregar</button>
      </div>
      <div className="flex flex-wrap gap-1">
        {tags.length === 0 && (
          <span className="text-sm text-gray-500">Crea etiquetas para usarlas aquí.</span>
        )}
        {tags.map((t) => (
          <button
            type="button"
            key={t.id}
            onClick={() => toggleTag(t.id)}
            className={`rounded px-2 text-xs ${
              selected.includes(t.id) ? 'bg-blue-600 text-white' : 'bg-gray-100'
            }`}
          >
            #{t.name}
          </button>
        ))}
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </form>
  )
}