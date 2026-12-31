import { mkdir, writeFile } from 'node:fs/promises'
import { get, post } from '../api.ts'

type Source = { id: number; name: string; category: string; label: string; country_code: string }
type Event = { title: string; start: string; end: string; url: string }

export const events = async ([cityId]: string[]) => {
  const sources = (await get(`/admin/cities/${Number(cityId)}/sources`)) as Source[]
  if (!sources.length) return console.log('No sources for this city')
  const { label, country_code } = sources[0]

  // category -> url -> event
  const found = new Map<string, Map<string, Event>>()
  let totalTokens = 0
  for (const [i, { id, name, category }] of sources.entries()) {
    console.log(`[${i + 1}/${sources.length}] Reading ${name} (${category})...`)
    const started = Date.now()
    const elapsed = () => `${Math.round((Date.now() - started) / 1000)}s`

    try {
      const { events: list, tokens } = (await post(`/admin/sources/${id}/events`)) as {
        events: Event[]
        tokens: number
      }
      totalTokens += tokens
      console.log(`  ${list.length} events, ${tokens} tokens, ${elapsed()}`)
      if (!list.length) continue

      const group = found.get(category) ?? new Map<string, Event>()
      for (const event of list) group.set(event.url, event)
      found.set(category, group)
    } catch (error) {
      console.error(`  Failed after ${elapsed()}: ${error instanceof Error ? error.message : error}`)
    }
  }
  if (!found.size) return console.log(`No events found. Tokens usage: ${totalTokens}`)

  // Picks the country's most likely language, e.g. PL -> pl-PL
  const locale = new Intl.Locale('und', { region: country_code }).maximize()
  const dates = new Intl.DateTimeFormat(locale.toString(), {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC', // keeps the calendar day unchanged
  })

  const toLine = ({ title, start, end, url }: Event, i: number) => {
    const date = dates.formatRange(new Date(start), new Date(end))
    return `${i + 1}. ${date}: [${title.replace(/[[\]\s]+/g, ' ').trim()}](<${url}>)`
  }

  const sections = [...found]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([category, group]) => {
      const heading = category[0].toUpperCase() + category.slice(1)
      const lines = [...group.values()].sort((a, b) => a.start.localeCompare(b.start)).map(toLine)
      return `## ${heading}\n\n${lines.join('\n')}`
    })

  const file = `output/city-${Number(cityId)}-${new Date().toISOString().slice(0, 10)}.md`
  await mkdir('output', { recursive: true })
  await writeFile(file, `# Events in ${label}\n\n*Tokens usage: ${totalTokens}*\n\n${sections.join('\n\n')}\n`)
  console.log(`Saved ${file}`)
}
