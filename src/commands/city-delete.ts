import { del } from '../api.ts'

export const cityDelete = async ([id]: string[]) => {
  await del(`/admin/cities/${id}`)
  console.log(`City deleted, id: ${id}`)
}
