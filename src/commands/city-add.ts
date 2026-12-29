import { parseArgs } from 'node:util'
import { post } from '../api.ts'

export const cityAdd = async (args: string[]) => {
  const { values } = parseArgs({
    args,
    options: {
      name: { type: 'string' },
      label: { type: 'string' },
      country: { type: 'string' },
    },
  })
  const { country, ...city } = values

  const { id } = (await post('/admin/cities', { ...city, country_code: country })) as { id: number }
  console.log(`City added, id: ${id}`)
}
