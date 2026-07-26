# Central AI Gateway — Windows Setup Guide
**Machine: jhw11 (192.168.2.188) & windows2 (192.168.2.219)**
**Server: aicli — Tailscale IP 100.68.217.114 | LAN IP: check with `hostname -I`**

---

## What Is This?

The Central AI Gateway is a Linux server running Gemini and Claude AI assistants. From your Windows PC you connect via SSH and either:
- Chat with the AI interactively
- Run safe diagnostic commands against your home servers (dockerpro, dockerTwo, storage, foodieServer)

---

## Prerequisites

- Windows 10 or 11 (SSH is built in — no extra software needed)
- Optional: [Tailscale](https://tailscale.com/download/windows) for remote access from outside your home network

---

## Step 1 — First Connection

Open **PowerShell** (Start → search "PowerShell"):

```powershell
# Over local network
ssh central@192.168.2.X   # replace with the server's LAN IP

# Or over Tailscale (works from anywhere)
ssh central@100.68.217.114
```

Type `yes` when asked to accept the host fingerprint. Enter the `central` user password.

---

## Step 2 — Set Up Passwordless Login (Do This Once)

This removes the need to type your password every time.

**In PowerShell on your Windows PC:**

```powershell
# 1. Generate an SSH key (skip if you already have one)
ssh-keygen -t ed25519 -C "jhw11"
# Press Enter 3 times to accept defaults and skip passphrase

# 2. Copy your public key to the server
type $env:USERPROFILE\.ssh\id_ed25519.pub | ssh central@100.68.217.114 "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
```

After this, `ssh central@100.68.217.114` connects instantly with no password.

---

## Step 3 — Launch the AI Gateway

After connecting via SSH:

```bash
~/ai.sh
```

Or just type:

```bash
ai
```

You will see the provider menu:

```
  Central AI Gateway
  ────────────────────
  1) Gemini  (default)
  2) Claude

  Select provider [1/2]:
```

Press **Enter** for Gemini, or **2** then Enter for Claude.

---

## Step 4 — Common Commands

### Ask the AI a question

```bash
# Interactive — select provider at menu, then type freely
ai

# CLI — one-shot question with provider specified
ai gemini "what servers do I have?"
ai claude "explain what n8n is"
ai "summarize my home server setup"    # uses Gemini by default
```

### Check your servers via SSH

```bash
# List running Docker containers
ai-ssh dockerpro "docker ps"
ai-ssh dockerTwo "docker ps"

# Check disk space
ai-ssh storage "df -h"
ai-ssh dockerpro "df -h"

# Check a service status
ai-ssh foodieServer "systemctl status nginx"

# View recent logs
ai-ssh dockerTwo "journalctl -u docker -n 50"
```

### Combine both — ask AI about server results

```bash
# 1. Get raw data
ai-ssh dockerpro "docker ps"

# 2. Paste output into the AI
ai gemini "here is my docker ps output: [paste here] — are there any containers that look unhealthy?"
```

---

## Session History & Resume

The AI gateway uses **tmux** for persistent sessions. This means:

- If your SSH connection drops, the AI session keeps running on the server
- When you reconnect, your session and conversation history are still there

### Resume a dropped session

```powershell
# Reconnect via SSH
ssh central@100.68.217.114

# Reattach to the existing session
~/ai.sh
```

`ai.sh` automatically detects and reattaches to your previous session — no extra commands needed.

### Manually manage tmux sessions

```bash
# List active sessions
tmux ls

# Attach to the AI session by name
tmux attach -t ai

# Detach without closing (keep session alive)
# Press: Ctrl+B, then D

# Kill the session entirely
tmux kill-session -t ai
```

---

## Your Managed Servers Reference

| Name | IP | User | Services |
|---|---|---|---|
| dockerpro | 192.168.2.118 | aiops | open-webui, rustdesk, n8n, openstock, obsidian |
| dockerTwo | 192.168.2.120 | aiops | Samba, Nextcloud, Wordpress, podcast generator, yt-dlp, FreshRSS |
| foodieServer | 192.168.2.197 | aiops | Office server |
| storage | 192.168.2.228 | root | Storage |

---

## Allowed SSH Commands (Safety Allowlist)

`ai-ssh` only permits commands starting with:

| Command | Purpose |
|---|---|
| `docker` | Container management |
| `systemctl` | Service start/stop/status |
| `journalctl` | Log viewing |
| `df` | Disk usage |

Anything else (e.g. `rm`, `reboot`) prints `Command not allowed` and exits safely.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `ssh: connect to host ... Connection refused` | Server may be offline; check Tailscale or ping the LAN IP |
| `ai: command not found` | Run `source ~/.bashrc` after logging in |
| `ai-ssh` says `KeyError: 'servername'` | Check spelling — server names are case-sensitive (e.g. `dockerpro`, not `DockerPro`) |
| tmux session not found | Run `ai` directly instead of `~/ai.sh` |
| AI not responding | Try the other provider: `ai claude "..."` or `ai gemini "..."` |
| SSH key not working | Re-run the `type ... \| ssh ...` key-copy command from Step 2 |

---

## Gateway File Locations (on the server)

| Path | Purpose |
|---|---|
| `/opt/ai-gateway/scripts/ai` | Main AI dispatcher |
| `/opt/ai-gateway/scripts/ai-ssh` | Safe SSH executor |
| `/opt/ai-gateway/prompts/system.txt` | Infrastructure context injected into AI |
| `/opt/ai-gateway/server_inventory/servers.yaml` | Server list |
| `/opt/ai-gateway/docs/` | This guide and architecture docs |
| `/opt/ai-tools/bin/` | Gemini and Claude CLI binaries |
| `~/ai.sh` | Entry point (tmux wrapper) |

---

*Last updated: March 2026 — Central AI Gateway v1*
