// Modelo de datos, centralizar la creación de nuevas tareas cuando se requiera aquí. 
//Capa de dominio del sistema.

export const STATUS = {
  TODO: 'todo',
  DOING: 'doing',
  DONE: 'done',
}

export const normalize = (s) => s.trim().toLowerCase()

export function createTask({ title, tagIds = [], dueDate = null, parentId = null }) {
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    status: STATUS.TODO,
    tagIds,
    dueDate,
    parentId,
    createdAt: new Date().toISOString(),
  }
}

export function createTag(name) {
  return { id: crypto.randomUUID(), name: name.trim() }
}