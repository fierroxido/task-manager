import { FILTERS } from '../utils/filters'

const LABELS = {
  [FILTERS.ALL]: 'Todas',
  [FILTERS.PENDING]: 'Pendientes',
  [FILTERS.DONE]: 'Completadas',
}

export default function FilterBar({ filter, onFilter, tag, onTag, tags }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {Object.values(FILTERS).map((f) => (
        <button
          key={f}
          onClick={() => onFilter(f)}
          className={`rounded px-3 py-1 text-sm ${
            filter === f ? 'bg-blue-600 text-white' : 'bg-gray-100'
          }`}
        >
          {LABELS[f]}
        </button>
      ))}
      <select
        value={tag}
        onChange={(e) => onTag(e.target.value)}
        className="ml-auto rounded border border-gray-300 px-2 py-1 text-sm"
      >
        <option value="">Todas las etiquetas</option>
        {tags.map((t) => (
          <option key={t} value={t}>
            #{t}
          </option>
        ))}
      </select>
    </div>
  )
}