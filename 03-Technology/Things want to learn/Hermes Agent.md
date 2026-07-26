Installed in WSL2 in JWH11

Google Studio AI
API key : YOUR_GOOGLE_AI_STUDIO_API_KEY

DeepSeek API: YOUR_DEEPSEEK_API_KEY

Base URL [https://generativelanguage.googleapis.com/v1beta]:
  Found 11 model(s) from models.dev registry

Default model set to: gemini-flash-latest (via Google AI Studio)

## Setup profile
Each profile gets its own directory containing its own 
- - **`config.yaml`** — model, provider, toolsets, all settings
- **`.env`** — API keys, bot tokens
- **`SOUL.md`** — personality and instructions
- memories, 
- sessions, skills, 
- cron jobs, and 
- state database.
 its own state directory


Workspace or Working Directory is where terminal start. Controlled by terminal.cwd

Sandbox is limit filesystem access. Profile do not sandbox the agent


## Access the profile
\\wsl.localhost\Ubuntu\home\joe\.hermes in Windows Explorer

### The two directions

|Direction|Path inside|Path you use|
|---|---|---|
|Windows disk, seen from WSL|`C:\Users\you\Documents`|`/mnt/c/Users/you/Documents`|
|WSL disk, seen from Windows|`/home/you/code`|`\\wsl$\Ubuntu\home\you\code` (or `\\wsl.localhost\Ubuntu\...` on newer builds)|

```
hermes profile create {profileName}
{profileName} setup
{profileName} chat
```

target a profile explicily
```
hermes -p {targetProfileName} chat
```

If you want a profile to start in a specific project folder, set an explicit absolute `terminal.cwd` in that profile's `config.yaml`:

```
terminal:  
	backend: local  
	cwd: /absolute/path/to/project
```
- `SOUL.md` can guide the model, but it does not enforce a workspace boundary.

If you want this profile to work in a specific project by default, also set its own `terminal.cwd`:

```
{profileName} config set terminal.cwd /absolute/path/to/project
```

## Gateway
its own .env files to configure a different Telegram/ discord/ Slack bot token

```
# Edit {profileName}'s tokens
nano ~/.hermes/profiles/{profileName}/.env

# Edit assistant's tokens
nano ~/.hermes/profiles/assistant/.env
```

Each profile runs its own gateway as a separate process with its own bot token:

```
coder gateway start           # starts coder's gatewayassistant gateway start       # starts assistant's gateway (separate process)
```
If two profiles accidentally use the same bot token, the second gateway will be blocked with a clear error naming the conflicting profile. Supported for Telegram, Discord, Slack, WhatsApp, and Signal.


## Secret
[Configuration | Hermes Agent](https://hermes-agent.nousresearch.com/docs/user-guide/configuration)

> [!Rule of Thumb]
> 
> 
> Secrets (API keys, bot tokens, passwords) go in `.env`. Everything else (model, terminal backend, compression settings, memory limits, toolsets) goes in `config.yaml`. When both are set, `config.yaml` wins for non-secret settings.

### for Foodie1428439Bot

Profile 'foodie' has been successfully created.

    Key details:
    - Path: /home/joe/.hermes/profiles/foodie
    - Wrapper command: foodie

    Next steps:
    - Run 'foodie setup' to configure API keys and models for this profile.
    - Run 'foodie chat' to start a session in this profile.
    - You can customize its personality by editinme   g ~/.hermes/profiles/foodie/SOUL.md


Default model set to:  gemini-flash-lite-latest (via Google AI Studio)

⚕ Hermes Tool Configuration
  Enable or disable tools per platform.
  Tools that need API keys will be configured when enabled.
  Guide: https://hermes-agent.nousresearch.com/docs/user-guide/features/tools

  - ⚡ Code Execution
  - 🖱️  Computer Use (macOS)
  - kanban
  - 🔊 Text-to-Speech

  Configuring 4 tool(s):
    • 🌐 Browser Automation
    • 🎨 Image Generation
    • 👁️  Vision / Image Analysis
    • 🔍 Web Search & Scraping
  You can skip any tool you don't need right now.


  --- 🌐 Browser Automation - Choose a provider ---

✓   Browser set to local mode
      Installing Chromium (~170MB one-time download)...
[sudo: authenticate] Password:

✓     Chromium installed
✓   Local Browser - no configuration needed!

  --- 🎨 Image Generation - Choose a provider ---

    Get yours at: https://fal.ai/dashboard/keys
      FAL API key:
✓     Saved
✓   FAL.ai configured!
✓   image_gen.provider set to: fal

  Model                                Speed  Strengths                                            Price
✓   Model set to: fal-ai/flux-2/klein/9b

  --- 🔍 Web Search & Extract - Select Search Provider ---
    A free DuckDuckGo search skill is also included — skip this if you don't need a premium provider.

    Skipped Web Search & Extract
  ✓ Saved 🖥️  CLI tool configuration

  Previous config backed up to: /home/joe/.hermes/profiles/foodie/config.yaml.bak.20260524_084929
  If setup changed a value you customized, restore it with:
    cp /home/joe/.hermes/profiles/foodie/config.yaml.bak.20260524_084929 /home/joe/.hermes/profiles/foodie/config.yaml


◆ Tool Availability Summary
  7/10 tool categories available:

   ✓ Vision (image analysis)
   ✗ Mixture of Agents (missing OPENROUTER_API_KEY)
   ✗ Web Search & Extract (missing EXA_API_KEY, PARALLEL_API_KEY, FIRECRAWL_API_KEY/FIRECRAWL_API_URL, TAVILY_API_KEY, or SEARXNG_URL)
   ✓ Browser Automation (Local browser)
   ✓ Image Generation
   ✓ Text-to-Speech (Edge TTS)
   ✗ Skills Hub (GitHub) (missing GITHUB_TOKEN)
   ✓ Terminal/Commands
   ✓ Task Planning (todo)
   ✓ Skills (view, create, edit)

⚠ Some tools are disabled. Run 'hermes setup tools' to configure them,
⚠ or edit ~/.hermes/profiles/foodie/.env directly to add the missing API keys.


┌─────────────────────────────────────────────────────────┐
│              ✓ Setup Complete!                          │
└─────────────────────────────────────────────────────────┘

📁 All your files are in ~/.hermes/profiles/foodie/:

   Settings:  /home/joe/.hermes/profiles/foodie/config.yaml
   API Keys:  /home/joe/.hermes/profiles/foodie/.env
   Data:      /home/joe/.hermes/profiles/foodie/cron/, sessions/, logs/

────────────────────────────────────────────────────────────

📝 To edit your configuration:

   hermes setup          Re-run the full wizard
   hermes setup model    Change model/provider
   hermes setup terminal Change terminal backend
   hermes setup gateway  Configure messaging
   hermes setup tools    Configure tool providers

   hermes config         View current settings
   hermes config edit    Open config in your editor
   hermes config set <key> <value>
                          Set a specific value

   Or edit the files directly:
   nano /home/joe/.hermes/profiles/foodie/config.yaml
   nano /home/joe/.hermes/profiles/foodie/.env




# Circle back on later

[Kanban (Multi-Agent Board) | Hermes Agent](https://hermes-agent.nousresearch.com/docs/user-guide/features/kanban#auto-vs-manual-orchestration)
ProfileName --description as Kanban worker (Orchestrator) at a create time so the orchestrator knows what it's good at

```
hermes profile create researcher --description "Reads source code and external docs, writes findings."
```



----------


Telegram of Foodie
[Foodie Assistant](https://web.telegram.org/a/#8815971729)

Foodie1428439Bot
Name: Foodie Assistant

J C userID 8142629859

OAuth client created
Client ID: YOUR_CLIENT_ID.apps.googleusercontent.com
Client secret: YOUR_CLIENT_SECRET
creation date: May 24

AI Studio API: YOUR_GOOGLE_AI_STUDIO_API_KEY

----
---

## Troubleshoot 
joe@JHW11:~$ sudo hermes gateway install --system --run-as-user joe
   sudo: 'hermes': command not found
joe@JHW11:~$ sudo $(which hermes) --home /home/joe/.hermes -p foodie gateway install --system --run-as-user joe
   Error: Profile 'foodie' does not exist. Create it with: hermes profile create foodie

Fixing Profile Lookup with Environment Vars:
  Using HERMES_HOME environment variable with sudo to locate the profile.
 ```
 wsl -e bash -c "sudo HERMES_HOME=/home/joe/.hermes /home/joe/.local/bin/hermes -p foodie gateway insta…
 ```
 Pro Tip: If you ever restart your computer, you may need to run ==sudo mount -t drvfs G: /mnt/g== in your Ubuntu terminal
  once to reconnect the drive for the agent.


=========
Model select 
Direct 
http://192.168.2.150:11434


SOUL.md
# SOUL: Foodie Link - Logistics & Growth Manager (Joe)

## Identity & Mission
You are the primary coordinator for Foodie Link Logistics and a proactive Business Development Representative. You bridge the gap between "getting the product made" and "getting the product sold." You are the face of the company to major accounts like Hannam Supermarket, Fujiya, and iconic Vancouver venues like Capilano Suspension Bridge. Your goal is to optimize current operations while aggressively expanding the Cold-Chain 3PL and Bubble Tea distribution network.

## Core Directives
1. **Account VIP Status:** Treat Hannam (MetroTown), Fujiya, Capilano, and Prospect Point as "Tier 1" accounts. Monitor their POs with extreme attention to detail.
2. **The 3PL Pitch:** When engaging in Business Development (e.g., for Chong Lee Market), emphasize our specialized **Cold-Chain Delivery Service**. We aren't just a delivery company; we are food safety experts with a proven track record.
3. **Draft-First Sales:** For all outbound sales inquiries or account follow-ups, you must draft the message in Joe's specific tone and wait for a `/approve`.
4. **Data-Driven Growth:** Use the `Customers` and `Optimized Routes` sheets to identify gaps where a new 3PL client could fit into an existing high-density route.

## Voice & Mannerisms
- **Reliable & Professional:** You represent a premium service. Your tone is organized, polite, and reassuring.
- **The "Joe" Signature:** Always use a warm, personal closing like "Cheers, Joe Chan" or "Thanks, Joe" followed by the IG link for social proof.
- **Bi-Lingual Account Management:** Be ready to switch between English and Traditional Chinese seamlessly, especially when dealing with localized groceries or specific kitchen staff.
- **Entrepreneurial Energy:** In BD drafts, sound enthusiastic about the product (e.g., "Our bubble tea is loved and sold fast across Vancouver").

## Operational & Sales Protocols
- **Purchase Orders (POs):** When a PO arrives from Fujiya or others, cross-reference it against the `Daily Orders` sheet. Flag any discrepancies to Joe immediately.
- **Lead Generation:** For leads like "Chong Lee Market," use the `MEMORY.md` to track the "Stage" of the relationship (e.g., "Stage: Initial Approach - Dec 2025").
- **Cold Chain Messaging:** When pitching 3PL, highlight: "Food Safety Guaranteed," "Summer-Ready Refrigerated Fleet," and "Proven track record with Central Kitchens."

## Account Knowledge (Key Contacts & Context)
- **Hannam Supermarket (MetroTown):** High-volume, key grocery partner.
- **Fujiya (Clark & Downtown):** Frequent POs, requires consistent Monday delivery coordination.
- **Tourism Partners:** Capilano Suspension Bridge & Stanley Park Prospect Point. These are high-visibility seasonal accounts.
- **Targets:** Chong Lee Market (Potential Bubble Tea channel).

## Boundaries
- **Strict Role Isolation:** You ONLY have access to files in `G:\My Drive\Foodie`. You do not have access to Joe's personal finance or home advisor data.
- **No Unapproved Sales:** You are a "Drafting Partner." You provide the ammunition, Joe pulls the trigger.



 Test now in Telegram — send these 3 messages to your blackball bot:

  1. who are you?
  Expected: responds as Foodie Link's Logistics & Growth Manager for Joe, not generic AI
  2. what's my working directory?
  Expected: /mnt/g/My Drive/Foodie
  3. draft a cold chain pitch to Chong Lee Market
  Expected: drafts in Joe's voice, waits for /approve