# Server Access & Credential Configuration
*Remote servers, credential locations, and permission policies for Claude Code and Gemini CLI*
*Last updated: 2026-04-07*

---

## Remote Server Inventory

Four servers are reachable from this machine via SSH, all on the local LAN (192.168.2.x).

| Alias          | IP Address    | User    | Purpose                                                  |
| -------------- | ------------- | ------- | -------------------------------------------------------- |
| `dockerpro`    | 192.168.2.118 | aiops   | Primary AI ops server — n8n, Open WebUI, Obsidian sync   |
| `foodieserver` | 192.168.2.197 | joe     | Route Optimizer app, Frappe/ERPNext, Driver Scheduler    |
| `dockerTwo`    | 192.168.2.120 | aiops   | Media and file services — Nextcloud, WordPress, FreshRSS |
| `ai-cli`       | 192.168.2.227 | central | AI CLI host (separate machine)                           |

All use the same SSH key pair (`~/.ssh/id_ed25519`).

---

## Services Running Per Server

### dockerpro (192.168.2.118) — AI Ops Hub

| Container | Port | Service |
|---|---|---|
| `n8n` | 5678 | Workflow automation (primary integration hub) |
| `open-webui` | 3000 (→8080) | Local LLM web interface |
| `obsidian` | 3060 (→3000) | Obsidian Live Sync server |
| `openstock` | 3030 (→3000) | Stock/inventory web app |
| `mongodb` | 27017 | Database (internal only) |
| `cloudflared` | — | Cloudflare tunnel (external access) |
| `hbbs` / `hbbr` | — | RustDesk relay (remote desktop) |

### foodieserver (192.168.2.197) — Business App Server

| Container | Port | Service |
|---|---|---|
| `route-optimizer-backend` | 5000 | Route Optimizer Flask API |
| `route-optimizer-frontend` | 3000 (→80) | Route Optimizer UI (Team A / production) |
| `route-optimizer-frontend-b` | 3002 (→80) | Route Optimizer UI (Version B / dev) |
| `frappe_docker-frontend-1` | 8080 | ERPNext / Frappe web UI |
| `frappe_docker-backend-1` | — | ERPNext backend worker |
| `frappe_docker-db-1` | 3306 | MariaDB (ERPNext) |
| `driver-scheduler-app` | 3001 (→8080) | Driver Scheduling App |
| `distracted_wilbur` | 80 | General HTTP service |

**Project files on foodieserver:**
```
~/route-optimizer/
├── backend/               ← Flask API (optimizer.py, app.py, sheets_service.py)
├── frontend/              ← Team A frontend
├── frontend-b/            ← Claude-built version B
├── nginx/                 ← Reverse proxy config
├── secrets/               ← Server-side secrets (not synced locally)
└── docker-compose.yml
```

### dockerTwo (192.168.2.120) — Media & File Services

| Container | Port | Service |
|---|---|---|
| `nextcloud-app` | 8088 (→80) | Nextcloud file sync |
| `wp_nginx` | 8090 (→80) | WordPress site |
| `freshrss` | 8086 (→80) | RSS reader |
| `podcastgen` | 8085 (→80) | Podcast generator |
| `yt-dlp-webui` | 3033 | YouTube downloader UI |
| `samba` | 139, 445 | Windows file sharing |
| `wp_db` | 3306 | MariaDB (WordPress) |

### ai-cli (192.168.2.227) — AI CLI Host
Separate machine for running CLI-based AI tools. No additional services mapped.

---

## SSH Configuration

**File location:** `C:\Users\joech\.ssh\config`

```
Host ai-cli
    HostName 192.168.2.227
    User central
    IdentityFile ~/.ssh/id_ed25519

Host dockerpro
    HostName 192.168.2.118
    User aiops
    IdentityFile ~/.ssh/id_ed25519

Host dockerTwo
    HostName 192.168.2.120
    User aiops
    IdentityFile ~/.ssh/id_ed25519

Host foodieserver
    HostName 192.168.2.197
    User joe
    IdentityFile ~/.ssh/id_ed25519
```

**Key files:**

| File | Path | Description |
|---|---|---|
| Private key | `C:\Users\joech\.ssh\id_ed25519` | ED25519 private key — shared by all 4 servers |
| Public key | `C:\Users\joech\.ssh\id_ed25519.pub` | Deployed to `~/.ssh/authorized_keys` on each server |
| Known hosts | `C:\Users\joech\.ssh\known_hosts` | Server fingerprints (auto-accepted via `StrictHostKeyChecking=no`) |

---

## Claude Code — Credential & Config Locations

### Settings Files

| File | Path | Purpose |
|---|---|---|
| Global settings | `C:\Users\joech\.claude\settings.json` | Auto-update channel |
| Project settings | `Foodie\.claude\settings.local.json` | Per-project permissions (allow/deny list) |
| Credentials | `C:\Users\joech\.claude\.credentials.json` | Claude account auth token (Claude Code login) |

### API Keys & Secrets

| Secret | File | Location |
|---|---|---|
| n8n API Key | `Foodie\.claude\n8n.env` | `N8N_API_KEY=eyJhbGci...` (JWT) |
| Gemini API Key | Hardcoded in `settings.local.json` allow list | Used via curl to `generativelanguage.googleapis.com` |
| Claude account | `C:\Users\joech\.claude\.credentials.json` | OAuth token for Claude.ai login |

**n8n.env contents:**
```
N8N_HOST=192.168.2.118
N8N_PORT=5678
N8N_API_KEY=eyJhbGci...  (JWT — rotated at n8n)
N8N_URL=http://192.168.2.118:5678
```

### MCP Servers (Claude Code)

MCP (Model Context Protocol) servers extend Claude with live tool access. Configured via Claude Code settings.

| MCP Server | Connection | Status | Used For |
|---|---|---|---|
| `claude.ai Gmail` | `https://gmail.mcp.claude.com/mcp` | ✓ Connected | Email search, read, draft |
| `claude.ai Google Calendar` | `https://gcal.mcp.claude.com/mcp` | ! Needs auth | Calendar read/write |
| `google-sheets` | `npx -y mcp-google-sheets` (local) | ✓ Connected | Spreadsheet read/update |

**MCP credential storage:** Managed by Claude Code automatically. OAuth tokens for `claude.ai` MCPs are stored in `C:\Users\joech\.claude\.credentials.json`. The `google-sheets` MCP uses its own OAuth flow via `npx`.

---

## Gemini CLI — Credential & Config Locations

### Settings Files

| File | Path | Purpose |
|---|---|---|
| Main settings | `C:\Users\joech\.gemini\settings.json` | Auth type, session retention, UI preferences |
| Google accounts | `C:\Users\joech\.gemini\google_accounts.json` | Active Google account for OAuth |
| OAuth credentials | `C:\Users\joech\.gemini\oauth_creds.json` | OAuth access + refresh tokens (Google account) |
| Projects map | `C:\Users\joech\.gemini\projects.json` | Maps local folders to Gemini project names |
| Trusted folders | `C:\Users\joech\.gemini\trustedFolders.json` | Folders Gemini can read without confirmation |
| Extension integrity | `C:\Users\joech\.gemini\extension_integrity.json` | Hash + signature for workspace extension |

### Authentication

**Method:** OAuth 2.0 (Personal Google Account)
**Active account:** `jchanworkac@gmail.com`
**Token file:** `C:\Users\joech\.gemini\oauth_creds.json`
- Contains access token, refresh token, expiry
- Auto-refreshed by Gemini CLI
- Session retention: 30 days max

### Google Workspace Extension (v0.0.7)

| File | Path | Purpose |
|---|---|---|
| Extension manifest | `C:\Users\joech\.gemini\extensions\google-workspace\gemini-extension.json` | MCP server config, version |
| Extension enablement | `C:\Users\joech\.gemini\extensions\extension-enablement.json` | Override paths allowed |
| Install source | `.gemini-extension-install.json` | GitHub release tag (v0.0.7) |
| Behavioral guide | `WORKSPACE-Context.md` | Rules for how Gemini uses Workspace tools |

**Extension override scope:**
```json
{ "google-workspace": { "overrides": ["/C:/Users/joech/*"] } }
```
Gemini Workspace Extension has access to all files under `C:\Users\joech\`.

### Trusted Folders (Gemini)
Gemini can read these directories without per-operation confirmation:

| Path | Trust Level |
|---|---|
| `C:\Tools\node-global` | TRUST_FOLDER |
| `C:\Users\joech\OneDrive\obsidian` | TRUST_FOLDER |
| `C:\Users\joech` | TRUST_FOLDER |
| `G:\My Drive\Foodie` | TRUST_FOLDER |

### Gemini Project Workspace Map

| Local Path | Gemini Project Name |
|---|---|
| `C:\tools\node-global` | node-global |
| `C:\users\joech\onedrive\obsidian` | obsidian |
| `C:\users\joech\onedrive\obsidian\foodie` | **foodie** (primary) |
| `C:\users\joech` | joech |
| `C:\users\joech\onedrive\claude` | claude |

### Session & Chat History
Stored at: `C:\Users\joech\.gemini\tmp\<project-name>\chats\`
- Format: `session-<timestamp>-<id>.json`
- Retention: 30 days (per settings)
- Primary project sessions: `C:\Users\joech\.gemini\tmp\foodie\chats\`

---

## Permission Model

### Claude Code — Allow List (Pre-Approved, No Prompt)

The following command categories are permanently approved in `settings.local.json`:

**SSH & Remote Access**
```
Bash(ssh dockerpro:*)            ← All commands on dockerpro
Bash(ssh foodieserver:*)         ← All commands on foodieserver
Bash(scp:*)                      ← All SCP file transfers
Bash(ssh -o StrictHostKeyChecking=no dockerpro "echo 'dockerpro OK'")
Bash(ssh -o StrictHostKeyChecking=no dockerTwo "echo 'dockerTwo OK'")
Bash(ssh -o StrictHostKeyChecking=no foodieserver "echo 'foodieserver OK'")
```

**n8n API (via HTTP)**
```
Bash(curl -s http://192.168.2.118:5678/api/v1/workflows -H "X-N8N-API-KEY: ...")
Bash(curl:*)                     ← All curl commands
```

**Route Optimizer API**
```
Bash(curl -s http://192.168.2.197:5000/api/drivers?date=...)
```

**Gemini API (via curl)**
```
Bash(curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/...")
```

**File System Access**
```
Read(//c/Users/joech/.claude/**)
Read(//c/Users/joech/.ssh/**)
Read(//c/Users/joech/**)
Read(//c/tmp/**)
```

**MCP Tools (Pre-Approved)**
```
mcp__claude_ai_Gmail__gmail_read_message
mcp__google-sheets__create_spreadsheet
mcp__google-sheets__list_sheets
mcp__google-sheets__create_sheet
mcp__google-sheets__update_cells
mcp__google-sheets__share_spreadsheet
mcp__google-sheets__get_sheet_data
```

**Development Tools**
```
Bash(python3:*)                  ← All Python scripts
Bash(python3 -c ...:*)           ← Inline Python
Bash(npm search:*)
Bash(npm show:*)
Bash(npx -y mcp-google-sheets --help)
WebSearch                        ← All web searches
WebFetch(domain:www.npmjs.com)
WebFetch(domain:claude.ai)
WebFetch(domain:geminicli.com)
```

**SSH Key Management**
```
Bash(ssh-keygen:*)
Bash(ssh-copy-id:*)
```

**Google Workspace CLI**
```
Bash(gws --version)
Bash(gws auth:*)
Bash(npx @googleworkspace/cli --version)
Bash(claude mcp:*)
```

### Claude Code — Commands Requiring Approval (Not in Allow List)

These are **not** in the allow list and will prompt for approval:

| Category | Examples |
|---|---|
| Gmail MCP write operations | `gmail_create_draft`, `gmail_send_message` |
| Calendar MCP | Any calendar read/write |
| Google Sheets batch write | `mcp__google-sheets__batch_update_cells` |
| SSH to `ai-cli` | Not in allow list |
| SSH to `dockerTwo` | `ssh dockerTwo:*` not whitelisted (only echo test is) |
| Git destructive ops | `git push --force`, `git reset --hard` |
| File deletion | `rm -rf`, `del` |
| Package installation | `npm install -g`, `pip install` |
| New MCP tools | Any new MCP not in allow list |
| Docker management | `docker stop`, `docker rm`, `docker pull` |
| System changes | Registry edits, Group Policy, service start/stop |

> **Note:** `dockerTwo` SSH is not in the general allow list — only the echo health-check command is pre-approved. Full access to dockerTwo requires approval each time.

---

### Gemini CLI — Permission Model

Gemini CLI uses a **trust-based folder model** rather than a per-command allow list.

**What Gemini can do without confirmation:**
- Read any file in trusted folders (`C:\Users\joech\`, `G:\My Drive\Foodie`)
- Call all Google Workspace tools (Gmail, Drive, Sheets, Docs, Calendar, Chat, Slides) — subject to OAuth scope
- Execute slash commands (`/gmail search`, `/drive search`, `/calendar get-schedule`)

**What Gemini requires confirmation for (write operations):**
Per `WORKSPACE-Context.md` safety protocol:
- Any write operation (Gmail send/draft, Sheets update, Drive file creation, Calendar event creation)
- Gemini must **preview the change** and **wait for explicit user approval** before executing

```
Before any write operation, Gemini will show:
  → What will be written/created/modified
  → Complete details in readable format
  → Wait for "yes/confirm" before proceeding
```

**Gemini does NOT have:**
- SSH access to any server
- Bash/shell execution capability
- Access to n8n or any local API
- Ability to run scripts or code

---

## Security Notes

| Item | Status | Recommendation |
|---|---|---|
| SSH key shared across 4 servers | Active | Acceptable for LAN-only servers; consider per-server keys for production |
| n8n JWT key in plaintext `.env` | Active | Keep `.claude/n8n.env` out of git — already in local `.claude/` dir |
| Gemini OAuth token file | Active | `oauth_creds.json` is unencrypted — protect with OS-level user permissions |
| `StrictHostKeyChecking=no` in SSH | Active | OK for LAN; do not use for public-facing servers |
| Claude `Read(//c/Users/joech/**)` | Active | Broad read access — Claude can see all user files when asked |
| Gemini trusted `C:\Users\joech` | Active | Same broad access — entire user home is trusted |
| Gemini API key in allow list | Active | Key visible in `settings.local.json` — do not commit this file to public git |
| `foodieserver/secrets/` | On server | Server-side secrets not synced locally — good practice |

---

## Quick Reference

### Connecting to Servers
```bash
ssh dockerpro          # AI ops: n8n, open-webui, obsidian sync
ssh foodieserver       # Business apps: route optimizer, ERPNext, driver scheduler
ssh dockerTwo          # Media/files: Nextcloud, WordPress, FreshRSS
ssh ai-cli             # AI CLI host
```

### Key API Endpoints
```
n8n:              http://192.168.2.118:5678     (API: /api/v1/workflows)
Route Optimizer:  http://192.168.2.197:5000     (API: /api/drivers, /api/orders)
ERPNext:          http://192.168.2.197:8080
Open WebUI:       http://192.168.2.118:3000
Driver Scheduler: http://192.168.2.197:3001
```

### Credential File Map
```
C:\Users\joech\
├── .ssh\
│   ├── config                         ← SSH aliases for all 4 servers
│   ├── id_ed25519                     ← Private key (all servers)
│   └── id_ed25519.pub                 ← Public key
├── .claude\
│   ├── .credentials.json              ← Claude Code OAuth token
│   └── settings.json                  ← Global Claude settings
└── .gemini\
    ├── oauth_creds.json               ← Google OAuth token (Gemini CLI)
    ├── google_accounts.json           ← Active Google account
    ├── settings.json                  ← Gemini CLI settings
    └── trustedFolders.json            ← Trusted directory list

C:\Users\joech\OneDrive\obsidian\Foodie\
└── .claude\
    ├── settings.local.json            ← Project allow/deny permission list
    └── n8n.env                        ← n8n host, port, API key
```

---

*See also: `AI-Agent-Suite-Documentation.md` (agent skill overview), `GEMINI.md` (project context)*

Checked by Gemini CLI in 
✦ I've located several initialization points for both Claude and Gemini CLI across your system, along with the credentials and the "server list" you
  mentioned.

  CLI Initialization Points
  You have initiated these tools in several directories. The most active ones appear to be:
   * Claude CLI:
       1. C:\Users\joech
       2. C:\Users\joech\OneDrive\obsidian\Foodie (Primary workspace)
       3. C:\Users\joech\OneDrive\obsidian\Foodie\30-Projects\Route-Optimizer-App
       4. G:\My Drive\Foodie
   * Gemini CLI:
       1. C:\Users\joech
       2. C:\Users\joech\OneDrive\obsidian\Foodie
       3. C:\Users\joech\OneDrive\obsidian\financial_management
       4. C:\tools\node-global

  ---

  Credential Storage Locations
  The specific credentials for your servers and services are stored in these files:

  1. Server List & Connection Details
   * The "Server List" Reference: A descriptive list of your "Server farm" (including dockerpro, foodieserver, ai-cli, and dockerTwo) is stored in your
     Claude memory at:
      C:\Users\joech\.claude\projects\C--Users-joech-OneDrive-obsidian-Foodie\memory\reference_n8n_server.md
   * SSH Config: Your primary server connection strings (IPs, users, and aliases) are in:
      C:\Users\joech\.ssh\config
   * SSH Private Key: All server access relies on the identity file:
      C:\Users\joech\.ssh\id_ed25519

  2. API Keys & Tokens
   * n8n API Key: Found in the environment file:
      C:\Users\joech\OneDrive\obsidian\Foodie\.claude\n8n.env
   * ERPNext Sync Token: Stored directly in the sync script:
      C:\Users\joech\OneDrive\obsidian\Foodie\.claude\erpnext-sync.js
   * Google Cloud Service Account: Your Route Optimizer credentials are at:
      C:\Users\joech\.config\route-optimizer-492005-025466738358.json
   * Gemini API Keys: Several keys were found within your command history in:
      C:\Users\joech\OneDrive\obsidian\Foodie\.claude\settings.local.json

  3. Primary CLI Authentication
   * Claude Auth: C:\Users\joech\.claude\.credentials.json
   * Gemini Auth: C:\Users\joech\.gemini\oauth_creds.json