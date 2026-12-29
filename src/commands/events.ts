import { mkdir, writeFile } from 'node:fs/promises'
import { get, post } from '../api.ts'

type Source = { id: number; name: string }
type Event = { title: string; start: string; end: string; url: string }

export const events = async ([cityId]: string[]) => {
  const sources = (await get(`/admin/cities/${Number(cityId)}/sources`)) as Source[]
  if (!sources.length) return console.log('No sources for this city')

  const found = new Map<string, Event>()
  for (const { id, name } of sources) {
    try {
      const list = (await post(`/admin/sources/${id}/events`)) as Event[]
      for (const event of list) found.set(event.url, event)
      console.log(`${name}: ${list.length} events`)
    } catch (error) {
      console.error(`${name}: ${error instanceof Error ? error.message : error}`)
    }
  }
  if (!found.size) return console.log('No events found')

  const lines = [...found.values()]
    .sort((a, b) => a.start.localeCompare(b.start))
    .map(({ title, start, end, url }, i) => {
      const date = start === end ? start : `${start} to ${end}`
      return `${i + 1}. ${date}: [${title.replace(/[[\]\s]+/g, ' ').trim()}](<${url}>)`
    })

  const file = `output/city-${Number(cityId)}-${new Date().toISOString().slice(0, 10)}.md`
  await mkdir('output', { recursive: true })
  await writeFile(file, `${lines.join('\n')}\n`)
  console.log(`Saved ${file}`)
}
