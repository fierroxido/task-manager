// Modelo de datos, centralizar la creación de nuevas tareas cuando se requiera aquí. 
//Capa de dominio del sistema.

export const STATUS = {
  TODO: 'todo',
  DOING: 'doing',
  DONE: 'done',
}

// Normaliza texto para comparar: sin espacios sobrantes ni mayúsculas
export const normalize = (s) => s.trim().toLowerCase()

export function createTask({ title, tagIds = [], dueDate = null }) {
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    status: STATUS.TODO,
    tagIds,
    dueDate,
    parentId: null,
    createdAt: new Date().toISOString(),
  }
}

export function createTag(name) {
  return { id: crypto.randomUUID(), name: name.trim() }
}