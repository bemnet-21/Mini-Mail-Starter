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

// TODO 1 (together) — get_email with a numeric id

// TODO 2 (independent) — search_emails with a keyword

// TODO 3 (optional) — count_emails

// TODO 4 (optional) — list_senders

// Register tools above this line. Keep stdout free for MCP messages.
await server.connect(new StdioServerTransport())
