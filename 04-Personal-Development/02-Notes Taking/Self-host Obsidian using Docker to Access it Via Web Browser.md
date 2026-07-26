---
title: Self-host Obsidian using Docker to Access it Via Web Browser
source: https://linuxhandbook.com/obsidian-docker-self-host/
author:
  - "[[../../Abhishek Kumar]]"
published: 2025-06-13
created: 2025-11-18
description: Can't afford or don't want to use the Obsidian Sync feature? Take matter into your own hand and self-host it via Docker.
tags:
  - Obsidian
  - Plugin
---

## Self-host Obsidian using Docker and Access it Via Web Browser

Can't afford or don't want to use the Obsidian Sync feature? Take matter into your own hand and self-host it via Docker.

· · 6 min read

<video src="blob:https://linuxhandbook.com/591e5cf3-7e6c-4fe2-90ac-6b510c7d78d5"></video><video width="0" height="0" src="https://gcdn.2mdn.net/videoplayback/id/50ad393d8f2c33f6/itag/346/source/web_video_ads/xpc/EgVovf3BOg%3D%3D/ctier/L/acao/yes/ip/0.0.0.0/ipbits/0/expire/3906911420/sparams/id,itag,source,xpc,ctier,acao,ip,ipbits,expire/signature/46502F496F204FC0A682857B6E65F7EBB6A66881.AAAAEEBF9E0B47933F715F12C348D518700BBD4D/key/ck2/file/file.mp4"></video>[![Warp Terminal](https://linuxhandbook.com/assets/images/warp.webp)](https://www.warp.dev/?utm_source=linux_handbook&utm_medium=display&utm_campaign=linux_launch)

Note-taking has come a long way from crumpled sticky notes and scattered.txt files. Today, we want our notes to be searchable, linked, visualized, and ideally, available anywhere. That’s where [Obsidian](https://obsidian.md/) shines.

![obsidian website hero image. it contains a laptop screen and a mobile screen with obsidian app opened in them.](https://linuxhandbook.com/content/images/size/w600/2025/06/obsidian-website-hero-screenshot.png)

Source: Obsidian.md

Built around plain-text Markdown files, Obsidian offers local-first knowledge management with powerful graph views, backlinks, and a thriving plugin ecosystem.

For many, it has become the go-to app for personal knowledge bases and second brains.

While Obsidian does offer [Obsidian Sync](https://obsidian.md/sync), a proprietary syncing service that lets you keep your notes consistent across devices, it’s behind a paywall.

![obsidian sync feature pricing on their website](https://linuxhandbook.com/content/images/size/w600/2025/06/obsidian-sync-pricing.png)

obsidian sync feature pricing on their website

That’s fair for the convenience, but I wanted something different:

*A central Obsidian server, running in my homelab, accessible via browser, no desktop clients, no mobile apps, just one self-hosted solution available from anywhere I go.*

And yes, that’s entirely possible.

Thanks to [LinuxServer.io](https://docs.linuxserver.io/images/docker-obsidian/), who maintain some of the most stable and well-documented Docker images out there, setting this up was a breeze.

![linuxserver.io obsidian webpage](https://linuxhandbook.com/content/images/size/w600/2025/06/linuxserver-io-obsidian.png)

linuxserver.io obsidian webpage

I’ve been using their containers for various services in my homelab, and they’ve always been rock solid.

Let me walk you through how I deployed Obsidian this way.

## Prerequisites

We assume you have:

- A Linux system with [Docker](https://docs.docker.com/engine/) and [Docker Compose](https://docs.docker.com/compose/) installed.
- A basic understanding of terminal commands.
- Familiarity with editing [YAML files](https://linuxhandbook.com/yaml-basics/).

💡

If you're new to Docker or Compose, check out our [beginner Docker series](https://linuxhandbook.com/courses/docker/) and [how to set up Docker Compose](https://linuxhandbook.com/docker-compose-ubuntu/) articles first.

## Setting up Obsidian

If you prefer keeping your self-hosted apps neatly organized (like I do), it's a good idea to create separate folders for each container.

This not only helps with manageability, but also makes it easier to back up or migrate later.

### 1\. Create a data directory for Obsidian

Let’s start by creating a folder for Obsidian data:

```bash
mkdir -p ~/docker/obsidian
cd ~/docker/obsidian
```

![creating data directory for obsidian](https://linuxhandbook.com/content/images/size/w600/2025/06/creating-data-directories-1.png)

creating data directory for obsidian

You can name it whatever you like, but I’m sticking with `obsidian` to keep things clear.

### 2\. Create a docker-compose.yml File

Now, we’ll set up a [Docker Compose file](https://linuxhandbook.com/docker-compose-quick-start/), this is the file that tells Docker how to run Obsidian, what image to use, which ports to open, and other important stuff.

You don’t need to write the whole thing from scratch. I’m using the official example from the LinuxServer.io image page, but with a few changes tailored to my system.

Just copy the following into a new file named `docker-compose.yml`:

```bash
version: "3.8"
services:
  obsidian:
    image: ghcr.io/linuxserver/obsidian:latest
    container_name: obsidian
    security_opt:
      - no-new-privileges:false
      - seccomp:unconfined
    healthcheck:
      test: timeout 10s bash -c ':> /dev/tcp/127.0.0.1/3000' || exit 1
      interval: 10s
      timeout: 5s
      retries: 3
      start_period: 90s
    ports:
      - "3000:3000"
    shm_size: "2gb"
    volumes:
      - ./config:/config:rw
    environment:
      CUSTOM_USER: yourusername
      PASSWORD: yourpassword
      PUID: 1000
      PGID: 1000
      TZ: Asia/Kolkata
    restart: unless-stopped
```

Let’s break down a few important parts of this:

- `image`: We're using the latest Obsidian image provided by LinuxServer.io.
- `volumes`: Maps a `config` folder in your current directory to Obsidian’s internal config directory, this is where all your Obsidian data and settings will live.
- `ports`: The app will be available on port 3000 of your machine. You can change this if you prefer a different port.
- `shm_size`: Allocates shared memory; useful for apps with a UI like Obsidian.
- `environment`: This is where you set up your user, password, timezone, and file ownership.
![docker compose file for obsidian with custom environment variables](https://linuxhandbook.com/content/images/size/w600/2025/06/docker-compose-file-for-obsidian-2.png)

docker compose file for obsidian with custom environment variables

Make sure you **replace** the following placeholders with your own values:

- `yourusername`: The username you'll use to log in to Obsidian.
- `yourpassword`: Choose a strong password.
- `TZ`: Use your local timezone. (Example: `Asia/Kolkata`)
- `PUID` and `PGID`: These should match your user’s UID and GID on the host system. To find them, run:

```bash
id yourusername
```

You'll get something like this:

```bash
uid=1000(yourusername) gid=1000(yourusername) groups=1000(yourusername),27(sudo),...
```

![checking the uid, gid of the user](https://linuxhandbook.com/content/images/size/w600/2025/06/uid-gid-values-of-user.png)

checking the uid, gid of the user

Use those values in your Compose file.

### 3\. Deploy the Container

Once the `docker-compose.yml` file is ready and the values are customized, go ahead and start the container:

```bash
docker-compose up -d
```

This command tells Docker to:

- Pull the Obsidian image (if it’s not already downloaded)
- Create a container using the settings we defined
- Run it in detached mode (`-d`), so it continues running in the background
![deploying the docker container](https://linuxhandbook.com/content/images/size/w600/2025/06/deploying-obsidian-container.png)

deploying the docker container

Give it a minute or two, the first time you run this, Docker needs to download the entire image and set everything up. After that, it’ll be much faster on subsequent restarts.

### Accessing Obsidian in your browser

Once it's done, you should be able to open Obsidian in your browser at:

```bash
http://localhost:3000
```

Or replace `localhost` with your server's IP if you’re not running it locally.

💡

****Optional:**** If you plan to access this instance from outside your local network, we ****strongly recommend**** putting it behind a reverse proxy like [Caddy](https://caddyserver.com/) or [NGINX](https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/) with HTTPS and authentication. You can even pair it with a secure tunneling solution (like [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/) or [Tailscale Funnel](https://tailscale.com/kb/1223/funnel)) if you're behind CGNAT.

Log in using the `CUSTOM_USER` and `PASSWORD` you set earlier.

![logging-in obsidian](https://linuxhandbook.com/content/images/size/w600/2025/06/signing-up-in-obsidian.png)

logging-in obsidian

Once inside, it will look like this:

![obsidian quick start page](https://linuxhandbook.com/content/images/size/w600/2025/06/obsidian-quick-start.png)

obsidian quick start page

Here you can:

- Create a **new vault**.
- Open an **existing vault** in the `config` volume.
- Explore the **graph view**, **plugins**, and everything else, right from the browser.

### Creating new vault

For this tutorial, we’ll keep things simple, I’m just going to create a new vault to get started.

Click on **"Create"**, give your vault a name (anything you like - "secondbrain", "mynotes", "vault", etc.), and Obsidian will take care of the rest.

It’ll create a new folder inside the mounted `config` directory we set up in Docker earlier. This means all your notes and settings will be saved persistently on your machine, even if the container is stopped or restarted.

![creating a new vault in obsidian](https://linuxhandbook.com/content/images/size/w600/2025/06/creating-new-vault.png)

creating a new vault in obsidian

After you name and create the vault, Obsidian will drop you straight into the note-taking interface. And that’s it, you’re in!

![welcome page in obsidian](https://linuxhandbook.com/content/images/size/w600/2025/06/create-notes-pane-obsidian.png)

welcome page in obsidian

You can now start writing notes, creating folders, and playing around with features like:

- **Graph view** to visualize links between notes
- **Command palette** to quickly access features
- **Themes and plugin settings** to customize your environment

Everything is accessible from the left sidebar, just like in the desktop app. No extra setup needed, just start typing and let your ideas flow.

## Final thoughts

Setting up Obsidian inside Docker was surprisingly easy, it didn’t take much time, and before I knew it, I had the full desktop-like experience running in my browser.

This setup is especially great for people on the go or students like me who love using Obsidian but can’t always afford the Sync feature just yet.

Now, I personally don’t mind paying for good software and I think Obsidian Sync is a solid service but those little costs start stacking up fast.

I’ve also seen quite a few Reddit threads where folks have built their own syncing setups using Syncthing to keep notes in sync across devices, and that seems like a solid workaround as well.

For me, this self-hosted browser version of Obsidian fits somewhere in the middle. It gives you the full experience without the limitations of a mobile app or the need to sync through someone else’s servers.

And if you're already in the self-hosting ecosystem, it’s just another powerful tool you can add to your stack.

## About the author

I'm definitely not a nerd, perhaps a geek who likes to tinker around with whatever tech I get my hands on. Figuring things out on my own gives me joy. BTW, I don't use Arch.