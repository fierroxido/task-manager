import { useState } from 'react'

export default function TagManager({ tags, onAdd, onDelete }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const res = onAdd(name)
    if (!res.ok) return setError(res.error)
    setName('')
    setError('')
  }

  return (
    <section className="space-y-2">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nueva etiqueta..."
          className="flex-1 rounded border border-gray-300 px-3 py-1 text-sm"
        />
        <button className="rounded bg-gray-800 px-3 py-1 text-sm text-white">
          Crear etiqueta
        </button>
      </form>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <div className="flex flex-wrap gap-1">
        {tags.map((t) => (
          <span key={t.id} className="rounded bg-blue-100 px-2 text-xs text-blue-700">
            #{t.name}{' '}
            <button onClick={() => onDelete(t.id)} aria-label={`Borrar ${t.name}`}>
              ✕
            </button>
          </span>
        ))}
      </div>
    </section>
  )
}