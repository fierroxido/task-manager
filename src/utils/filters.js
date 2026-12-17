import { STATUS } from './task'

export const FILTERS = { ALL: 'all', PENDING: 'pending', DONE: 'done' }

export function filterTasks(tasks, filter, tagId) {
  return tasks.filter((t) => {
    const byStatus =
      filter === FILTERS.ALL ||
      (filter === FILTERS.DONE ? t.status === STATUS.DONE : t.status !== STATUS.DONE)
    const byTag = !tagId || t.tagIds.includes(tagId)
    return byStatus && byTag
  })
}