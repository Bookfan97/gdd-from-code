# Delivery: local files, optional MCP post, paste recipe

Files are always success. Stage 5 writes `gdd.md` + `gdd.html` to the repo root **regardless of what stage 7 does** (and the stage-6 wizard, when it runs, rewrites them in place first). **Post what is on disk after the wizard has run — never a pre-wizard copy**; stage 7b sends `gdd.html` exactly as it stands. Delivery problems print a hint and exit successfully — never fail a run whose document already exists.

## Stage 7a — no `GDD_API_KEY` (the default)

Print exactly one line:

> Saved locally — set `GDD_API_KEY` to post automatically.

Then give the paste recipe (below). Done. No key hunt, no error.

## Stage 7b — `GDD_API_KEY` set: post via MCP

`POST https://gamedesigndoc.online/api/mcp` — a stateless Streamable-HTTP MCP server; each JSON-RPC request stands alone, no session to init.

```
POST /api/mcp
Authorization: Bearer $GDD_API_KEY
Content-Type: application/json
Accept: application/json, text/event-stream

{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"create_document","arguments":{"title":"<doc title>","content":"<gdd.html>"}}}
```

Success: `result.content[0].text` is JSON `{ "id", "title", "url" }`. **`url` is relative** — prefix the origin: `https://gamedesigndoc.online/documents/<id>`. Print that URL.

Post the **HTML** (`gdd.html`): the site stores content verbatim and renders non-JSON bodies as HTML; posted Markdown would show `#` as literal text. Sections must be `<h2>` so `update_document_section` can address them later.

Rate limit: 300 requests/min per key.

### Failure → hint (print, then exit success — no retry loop)

| Response | Hint |
|---|---|
| `401 "Missing API key"` | No key reached the request — `GDD_API_KEY` is unset in this environment. |
| `401 "Invalid or revoked API key"` | Key is wrong or revoked — mint a new one at gamedesigndoc.online/settings/api-keys. |
| `401 "Unauthorized"` | MCP access is switched off for this account (kill switch) — not a key problem; use the paste path. |
| `403 "Workspace access denied"` | Your membership in the key's workspace is gone — check workspace membership. |
| `402 "pro_required"` (+ `upgradeUrl`) | The workspace needs a Pro plan — upgrade at gamedesigndoc.online/settings/billing. |
| `429 "Too many requests"` | Over 300 req/min for this key — wait a minute; the files are already saved. |
| `403 "Forbidden"` | Blocked by rate-limit/bot protection — use the paste path. |
| tool result `isError: true` | Read its text: access, workspace, Pro, or title-validation message. |

Match 401s **on the body**: "Unauthorized" means the flag, not the key.

Key facts: minted once in the browser at `/settings/api-keys` (requires Pro + access enabled), shown once as 64 hex chars, revocable anytime at the same page. No key → no headless path exists (`POST /api/documents` is session-only).

## The paste recipe (what to tell the user)

**Preferred — paste `gdd.md`:** create a blank document on gamedesigndoc.online, select all of `gdd.md` in any editor, copy, paste. Headings, flat lists, bold/italic, inline code and links become real editor blocks.

**Alternative — paste rendered HTML:** open `gdd.html` in a browser, Select All, Copy, paste. **Never paste the raw HTML source** from a code editor — it lands as literal markup.

**After pasting, make one small edit** so the save rewrites the body as rich JSON — until then, exports to GitHub/Notion/Confluence/Google return zero blocks (in-editor Markdown/DOCX/PDF downloads are fine either way).

**Not an import:** the site's wizard "Import from documentation" box prefills seven wizard prompts at most and drops headings — it does not import the document body. Don't point users at it.
