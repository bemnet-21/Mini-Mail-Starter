# Mini Mail MCP | Instructor copy

Keep this edition private. All five tools are registered in src/index.ts. Teach from the starter and keep this solution available as a backup. For setup, see Assignment.md. Generate the configuration in the folder you intend to demonstrate. Switch the mini_mail entry when switching copies. This copy exposes five tools immediately.

| Minutes | Activity |
|---|---|
| 0–10 | List the ten summaries. Ask why the client cannot open the room change. |
| 10–20 | Trace the name, description, schema, callback and reply. Show how stdio connects the server. |
| 20–35 | Type get_email together. Compare a valid ID, missing ID and invalid ID. |
| 35–50 | Let pairs implement search_emails. Offer filter, includes and map as hints. Fast finishers can add the two optional tools. |
| 50–55 | Run the final prompt in a new conversation. |
| 55–60 | Compare a one-off CLI lookup with discoverable tools and review results. |

## Direct checks

Use a manual MCP client such as Inspector to call these tools if the AI changes your inputs. Choose stdio and copy the command and argument printed by npm run --silent config.

| Tool | Arguments | Expected |
|---|---|---|
| list_emails | {} | Ten summaries, no body |
| get_email | {"id":3} | Room change from Lab 2 to Lab 4 |
| get_email | {"id":99} | Email not found, isError true |
| get_email | {"id":0} | Schema error |
| search_emails | {"keyword":" WORKSHOP "} | 2, 3, 7 without bodies |
| search_emails | {"keyword":"volcano"} | [] |
| search_emails | {"keyword":" "} | Schema error |
| count_emails | {} | 10 |
| list_senders | {} | hana, tinsae, abel, library, news, each at example.com |

**Final answer** • Thursday at 10 AM in Lab 4. Email 2 gives the original time and Lab 2. Email 3 updates the room and keeps the time. Email 7 asks everyone to bring a laptop and charger.

**CLI comparison** • After building, run the following in the project root to fetch one known ID directly.

```sh
node --input-type=module -e "import {emails} from './dist/emails.js'; console.log(emails.find(e=>e.id===3))"
```

The command works for a known lookup. MCP makes the operations discoverable by clients. The agent combines facts from several messages. Neither approach requires real mailbox access.
