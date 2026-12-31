import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'
import { emails } from './emails.js'

const server = new McpServer({ name: 'mini-mail', version: '1.0.0' })

// Keep message bodies out of lists and search results.
function summary({ id, from, subject }: typeof emails[number]) {
  return { id, from, subject }
}

function reply(value: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(value) }] }
}

server.registerTool('list_emails', {
  description: 'List all email IDs, senders and subjects without message bodies.',
  inputSchema: {}
}, () => reply(emails.map(summary)))

server.registerTool('get_email', {
  description: 'Open a full email by numeric ID, including its body.',
  inputSchema: { id: z.number().int().positive() }
}, ({ id }) => {
  const email = emails.find(item => item.id === id)
  if (!email) return { ...reply('Email not found'), isError: true }
  return reply(email)
})

server.registerTool('search_emails', {
  description: 'Find email summaries by a keyword in the subject or body, ignoring case.',
  inputSchema: { keyword: z.string().trim().min(1) }
}, ({ keyword }) => {
  const term = keyword.toLowerCase()
  const matches = emails.filter(email =>
    email.subject.toLowerCase().includes(term) ||
    email.body.toLowerCase().includes(term)
  )
  return reply(matches.map(summary))
})

server.registerTool('count_emails', {
  description: 'Return the total number of inbox messages.',
  inputSchema: {}
}, () => reply(emails.length))

server.registerTool('list_senders', {
  description: 'List each distinct sender address once, in order of first appearance.',
  inputSchema: {}
}, () => {
  const addresses = emails.map(email => email.from)
  return reply([...new Set(addresses)])
})

await server.connect(new StdioServerTransport())
