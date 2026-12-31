# Mini Mail MCP | Where is the workshop?

**One hour • 10 fictional messages • One file to edit**

A workshop invitation arrived, then the room changed. Can your AI assistant find the latest location and tell you what to bring? You will give it two tools to answer that question using only the mailbox.

## Before class • 5–10 minutes

Use Node.js 22 or 24, npm and an MCP client such as Antigravity. No email account or mailbox credentials are needed. Extract the starter and open a terminal beside package.json. Run each command separately.

```sh
node -v
npm ci
npm run build
npm run --silent config
```

1. The last command prints JSON for your computer. In Antigravity's MCP configuration, add the mini_mail entry under the existing mcpServers object. If starting with an empty file, paste the whole JSON. Preserve any existing servers. [Client configuration guide](https://antigravity.google/docs/mcp/).
2. Save and refresh the connection. The client starts the server for you. Check that Mini Mail exposes only list_emails.
3. Ask “Use only Mini Mail MCP. List my emails with IDs, senders and subjects. Do not use the terminal or read project files.” Verify the tool call and 10 summaries.
4. Ask “Using only those tools, what does email 3 say?” Look at the returned fields. Does the client have the body? Bring your observation or setup error to class. Leave the TODOs untouched for now.

## During class

Edit only src/index.ts. Keep the data in src/emails.ts unchanged. Follow the list_emails example. Put registrations above server.connect. Use reply to format results and summary to leave bodies out of lists. After each addition save, run `npm run build`, then reconnect your client. Check tool calls and arguments, since a model may answer from earlier messages.

### 1 · Together — get_email

Accept id as a positive integer. Return the matching full email. Report an MCP tool error with isError true for a missing ID. Use Zod to reject malformed IDs.

- Open ID 3. Confirm that the response includes a body and a room change.
- Try ID 99. Expect “Email not found”.
- Try ID 0. Expect a validation error if the client submits it.

### 2 · Independently — search_emails

Accept keyword as a string. Trim spaces and reject a blank keyword. Match part of either the subject or body, ignoring case. Return summaries in original order. Return an empty array for no matches.

| Try | Expected outcome |
|---|---|
| workshop | IDs 2, 3 and 7 |
| WORKSHOP | Same three results |
| volcano | Empty array |
| Spaces only | Validation error |

Why should email 3 appear even though its subject is “Room change”?

### 3 · Optional quick challenges

- **count_emails** accepts no arguments and returns the number of emails. Expect 10. Calculate it from the data.
- **list_senders** accepts no arguments and returns unique sender addresses in order of first appearance. Expect five addresses. Try a Set.

### 4 · Final demonstration

Start a fresh chat. Ask “Use only Mini Mail MCP. Search for workshop, open each match and tell me the current room, time and what to bring. Cite the email IDs and explain any change.”

Show your partner the search call and the individual reads. Explain which facts came from the server and what the AI inferred. Give one example where a single terminal command would be enough.

**Finish line** • Show three working tools. The two quick challenges are optional. No deployment or external submission is required.

## If you get stuck

- Check that the terminal is in the folder containing package.json. Windows users can try npm.cmd.
- If npm start appears to wait, the server is listening for a client. Stop it with Ctrl+C and connect through your client.
- If the tool list is stale, rebuild and restart the connection. Regenerate config if you moved the folder.
- Keep console.log out of the server. Use console.error for debugging because stdout carries MCP messages.
