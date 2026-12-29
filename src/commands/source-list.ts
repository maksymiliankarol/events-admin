import { get } from '../api.ts'

type Source = { id: number; name: string; url: string }

export const sourceList = async ([cityId]: string[]) => {
  const sources = (await get(`/admin/cities/${Number(cityId)}/sources`)) as Source[]
  if (!sources.length) console.log('No sources for this city')
  else console.table(sources)
}
