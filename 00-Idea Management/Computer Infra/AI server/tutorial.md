# Central AI Gateway — User Tutorial

## Prerequisites

- A Windows PC (jhw11 at 192.168.2.188 or windows2 at 192.168.2.219)
- SSH client: Windows 10/11 has `ssh` built into PowerShell/CMD, or use [PuTTY](https://putty.org)
- Optional but recommended: [Tailscale](https://tailscale.com/) installed on your Windows PC for remote access

---

## 1. Connecting from Windows

### Over Local Network

Open PowerShell or CMD:

```powershell
ssh central@192.168.2.X   # replace X with this server's LAN IP
```

### Over Tailscale (from anywhere)

```powershell
ssh central@100.68.217.114
```

You will be prompted for the `central` user password on first login.

---

## 2. Setting Up Passwordless SSH (Recommended)

Passwordless login is faster and more secure than password auth.

**On your Windows PC (PowerShell):**

```powershell
# Generate a key pair (skip if you already have one)
ssh-keygen -t ed25519 -C "jhw11"

# Copy your public key to the server
type $env:USERPROFILE\.ssh\id_ed25519.pub | ssh central@100.68.217.114 "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
```

After this, `ssh central@100.68.217.114` connects without a password.

---

## 3. Launching the AI Gateway

After connecting via SSH, run:

```bash
ai
```

Or let `~/ai.sh` do it automatically if you connected via `ssh -t central@100.68.217.114 ~/ai.sh`.

---

## 4. Interactive Mode

Running `ai` with no arguments opens the provider menu:

```
  Central AI Gateway
  ────────────────────
  1) Gemini  (default)
  2) Claude

  Select provider [1/2]:
```

- Press **Enter** or **1** → Gemini
- Press **2** → Claude

You are now in a live AI session. Type your questions normally.

---

## 5. CLI Mode (Non-Interactive)

Pass the provider and your question directly on the command line:

```bash
ai gemini "what docker containers are running on dockerpro?"
ai claude "explain the difference between systemd and docker"
ai "summarize my server infrastructure"   # uses default provider (gemini)
```

The infrastructure context from `prompts/system.txt` is automatically injected.

---

## 6. Running SSH Commands Against Managed Servers

`ai-ssh` runs a limited set of safe commands on your servers:

```bash
# List running containers on dockerpro
ai-ssh dockerpro "docker ps"

# Check disk usage on storage server
ai-ssh storage "df -h"

# View recent logs for a service
ai-ssh dockerTwo "journalctl -u docker --since '1 hour ago'"

# Check service status
ai-ssh foodieServer "systemctl status nginx"
```

### Available Servers

| Name | IP | User |
|---|---|---|
| storage | 192.168.2.228 | root |
| dockerpro | 192.168.2.118 | aiops |
| dockerTwo | 192.168.2.120 | aiops |
| foodieServer | 192.168.2.197 | aiops |

### Safety: Blocked Commands

Dangerous commands are blocked:

```bash
ai-ssh dockerpro "rm -rf /"
# → Command not allowed
```

Only `docker`, `systemctl`, `journalctl`, and `df` are permitted.

---

## 7. Switching Providers

In CLI mode, put the provider name first:

```bash
ai gemini "..."
ai claude "..."
```

In interactive mode, select at the menu prompt.

---

## 8. Persistent Sessions with tmux

When you connect via `~/ai.sh`, your AI session is wrapped in tmux. This means:

- If your SSH connection drops, the session keeps running
- Reconnect with `ssh central@100.68.217.114` then `tmux attach -t ai`
- Or just run `~/ai.sh` again — it will reattach automatically

---

## 9. Troubleshooting

| Problem | Solution |
|---|---|
| `ai: command not found` | Check `echo $PATH` includes `/opt/ai-gateway/scripts` |
| `gemini: command not found` | Check `echo $PATH` includes `/opt/ai-tools/bin` |
| SSH connection refused | Verify server is up: `ping 100.68.217.114` |
| `ai-ssh` returns "Command not allowed" | Only `docker`, `systemctl`, `journalctl`, `df` are allowed |
| tmux session not resuming | Run `tmux ls` to list sessions; `tmux attach -t ai` to reconnect |
| Provider not responding | Try the other provider: `ai claude "..."` or `ai gemini "..."` |

---

## 10. Example Workflow

```bash
# Connect from Windows
ssh central@100.68.217.114

# Check what's running on your docker servers
ai-ssh dockerpro "docker ps"
ai-ssh dockerTwo "docker ps"

# Ask AI about an issue
ai gemini "one of my docker containers on dockerpro keeps restarting — how do I debug it?"

# Check logs on that server
ai-ssh dockerpro "journalctl -u docker -n 50"

# Ask AI to interpret the logs (paste output)
ai claude "here are the logs: [paste] — what's wrong?"
```
