import { del } from '../api.ts'

export const sourceDelete = async ([id]: string[]) => {
  await del(`/admin/sources/${id}`)
  console.log(`Source deleted, id: ${id}`)
}
