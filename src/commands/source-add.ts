import { parseArgs } from 'node:util'
import { post } from '../api.ts'

export const sourceAdd = async (args: string[]) => {
  const { values } = parseArgs({
    args,
    options: {
      city: { type: 'string' },
      name: { type: 'string' },
      url: { type: 'string' },
      category: { type: 'string' }
    },
  })
  const { city, ...source } = values

  const { id } = (await post('/admin/sources', { ...source, city_id: Number(city) })) as { id: number }
  console.log(`Source added, id: ${id}`)
}
