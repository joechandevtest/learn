
                User
                 │
                 ▼
        AI Command Interface
                 │
                 ▼
          AI Gateway Server
        ┌────────────────────┐
        │ Gemini / Claude    │
        │ Command planner    │
        │ Execution engine   │
        └─────────┬──────────┘
                  │
          SSH orchestration
                  │
      ┌───────────┼───────────┐
      │           │           │
  Proxmox       Docker     Mac mini
  servers       hosts      office


`ai-gateway/`
  `scripts/`
  `prompts/`
  `server_inventory/`

Ubuntu setup:

`sudo apt update`  
`sudo apt install nodejs npm git docker.io python3 python3-pip tmux`

---

# 4. Install shared AI CLI tools

Create shared tool directory:

`sudo mkdir -p /opt/ai-tools`  
`sudo chown $USER:$USER /opt/ai-tools`

Set npm global location:

`npm config set prefix /opt/ai-tools`

Add to PATH:

`echo 'export PATH=$PATH:/opt/ai-tools/bin' >> ~/.bashrc`  
`source ~/.bashrc`

Install tools:

`npm install -g @google/gemini-cli`
`npm install -g @anthropic-ai/claude-code` `
`npm install -g openai`

Now all tools are in:

`/opt/ai-tools`

# 6. Secure access using Tailscale

Since you already use Tailscale.

Install:

`curl -fsSL https://tailscale.com/install.sh | sh  `
`sudo tailscale up`

# 7. Create AI helper commands

Example script:

`/opt/ai-tools/scripts/ask-gemini`

`#!/bin/bash  `
`gemini "$@"`

Make executable:

`chmod +x ask-gemini`
# 8. Connect AI to your servers (Server Inventory Approach)

Create a server inventory file.

Example:

~/servers.yaml

`servers:`
  `proxmox:`
    `role: hypervisor`
    `location: home-lab`


# Security

Credential
Normally SSH requires:

`ssh user@host`

However if you configure:

`~/.ssh/config`

Example:

Host warehouse  
  HostName 192.168.2.50  
  User admin  
  IdentityFile ~/.ssh/id_ed25519


## Safety layer (very important)

Advanced system includes:

allow list commands  
approval step  
dry-run mode

# 5. Method 1 — Restricted SSH users (very effective)

Instead of allowing full root access, create **restricted accounts**.

Example:

aiuser

Allowed commands only:

docker  
systemctl restart  
df  
journalctl

Example in `sudoers`:

aiuser ALL=(ALL) NOPASSWD: /usr/bin/docker  
aiuser ALL=(ALL) NOPASSWD: /usr/bin/systemctl restart *

But NOT:

rm  
shutdown  
useradd

So even if AI tries something dangerous:

rm -rf /

The server will reject it.

This is the **most effective protection**.

# 6. Method 2 — Command proxy (better than jump server)

Instead of letting AI SSH directly, create a **command proxy script**.

Architecture:

User  
  │  
  ▼  
AI CLI  
  │  
  ▼  
Command proxy  
  │  
  ▼  
Servers

Example allowed commands:

check disk  
restart docker  
check logs

Example blocked:

delete filesystem  
shutdown  
format disk

The proxy decides.

---

# 7. Method 3 — Approval workflow

AI proposes commands, but they must be approved.

Example:

AI suggests:

docker restart n8n

System asks:

Approve command? (y/n)

Only after approval does it run.

Many DevOps teams use this.
# Memory storage
## Option B (gateway memory)

All users connect to **one central gemini CLI instance**.

Example:

ssh ai-gateway  
gemini

Now conversation history lives on the gateway.

Every user shares the same environment.

This gives **shared memory per session**.

---

## Option C (persistent AI memory)

This is more advanced.

Memory stored in:

database  
vector database  
files

# Operations
# 7. Where the commands run

Two possibilities.

---

## Model A

You login to gateway.

ssh ai-gateway  
gemini

AI gateway runs commands to other servers.

AI gateway → SSH → servers

---

## Model B

You stay on your laptop.

gemini

But the script sends commands to gateway.

Laptop → gateway → server

Model A is simpler.

# Usage example
# Practical AI helper implementation (lightweight)

You asked for a practical implementation.  
Here is a **very simple AI helper that can read server logs**.

Create directory:

mkdir ~/ai-tools

Create script:

nano ~/ai-tools/analyze-log

Script:

`#!/bin/bash`  
`SERVER=$1`  
`LOGFILE=$2`  
`ssh $SERVER "tail -n 200 $LOGFILE" | gemini "Analyze this log and explain problems:"`

Make executable:

`chmod +x ~/ai-tools/analyze-log`

Usage:

analyze-log warehouse /var/log/syslog

What happens:

1. SSH connects to server
    
2. gets log
    
3. sends to Gemini
    
4. Gemini explains issue

### Another example: check disk on servers.

Create:

`nano ~/ai-tools/check-disk`

Script:

`#!/bin/bash`  
  `SERVER=$1`  
  `ssh $SERVER "df -h" | gemini "Explain disk usage and highlight problems:"`

Usage:

check-disk warehouse

# Practical example

On servers create user:

aiops

SSH key only.

In `/etc/sudoers`:

aiops ALL=(ALL) NOPASSWD: /usr/bin/docker  
aiops ALL=(ALL) NOPASSWD: /bin/systemctl restart *  
aiops ALL=(ALL) NOPASSWD: /bin/journalctl

Then AI scripts run:

ssh aiops@server docker ps

Even if AI tries:

ssh aiops@server rm -rf /

It will fail.

-----
central@aicli:~$ ssh-keygen -t ed25519 -C "aicli"

Generating public/private ed25519 key pair.
Enter file in which to save the key (/home/central/.ssh/id_ed25519):
Enter passphrase (empty for no passphrase):
Enter same passphrase again:
Your identification has been saved in /home/central/.ssh/id_ed25519
Your public key has been saved in /home/central/.ssh/id_ed25519.pub
The key fingerprint is:
SHA256:QrkNb0EafuBMfqKTnxEyjLFpx3AUpFmKjuQj9+zgYCg aicli
The key's randomart image is:
+--[ED25519 256]--+
|  oo*.+ .        |
| . # * *         |
|..O * % +        |
|=. . * X .       |
|o+. + + S        |
|o..o o =         |
|E.. o o          |
|oo o             |
|  . .            |
+----[SHA256]-----+

central@aicli:~$ cat ~/.ssh/id_ed25519.pub
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAICmU7GWntConPEnQBqkg/rbzdJRyiIu5iJPRmJUEkyPX aicli

# 4. Create restricted SSH user on each server

On every managed server:

sudo adduser aiops

Disable password login:

sudo passwd -l aiops

Add your gateway SSH key:

mkdir -p /home/aiops/.ssh  
nano /home/aiops/.ssh/authorized_keys

Paste gateway public key.

Fix permissions:

chmod 700 /home/aiops/.ssh  
chmod 600 /home/aiops/.ssh/authorized_keys  
chown -R aiops:aiops /home/aiops/.ssh


# 7. Switching AI providers

Run:

AI_PROVIDER=claude ai explain docker networking

or:

AI_PROVIDER=gemini ai explain docker networking

This lets you easily switch models.