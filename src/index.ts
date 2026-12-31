import { cityAdd } from './commands/city-add.ts'
import { cityDelete } from './commands/city-delete.ts'
import { sourceAdd } from './commands/source-add.ts'
import { sourceDelete } from './commands/source-delete.ts'
import { events } from './commands/events.ts'
import { sourceList } from './commands/source-list.ts'

const commands: Record<string, { usage: string; run: (args: string[]) => Promise<void> }> = {
  'city-add': {
    usage: '--name <slug> --label <label> --country <code>',
    run: cityAdd,
  },
  'city-delete': {
    usage: '<city-id>',
    run: cityDelete,
  },
  'source-add': {
    usage: '--city <city-id> --name <name> --url <url> --category <category>',
    run: sourceAdd,
  },
  'source-list': {
    usage: '<city-id>',
    run: sourceList,
  },
  'source-delete': {
    usage: '<source-id>',
    run: sourceDelete,
  },
  events: {
    usage: '<city-id>',
    run: events,
  },
}

const help = Object.entries(commands)
  .map(([name, { usage }]) => `  ${name} ${usage}`)
  .join('\n')

const [name = 'help', ...args] = process.argv.slice(2)

try {
  if (name === 'help') console.log(`Commands:\n${help}`)
  else if (Object.hasOwn(commands, name)) await commands[name].run(args)
  else throw new Error(`Unknown command: ${name}\nCommands:\n${help}`)
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
}
