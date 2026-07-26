# YouTube Video to Podcast & WordPress Generator — Project Idea

> **Status:** Proposed (Research / Requirements Phase)
> **Date:** 2026-06-14
> **Scope:** Self-hosted automation script/service (Docker-based)
> **Goal:** Input a YouTube URL and automatically generate:
> 1. A detailed written post (insights, tutorials, highlights, and action plans) with video and audio embeds on **WordPress**.
> 2. A companion podcast episode (Text-To-Speech audio of the summary) published to a self-hosted **Podcast RSS Feed**.
> 3. Extracted subtitles retained in local storage for archival and search.

---

## 1. System Architecture & Workflow

Here is how the automated pipeline flows from a single YouTube URL input to the final outputs:

```mermaid
graph TD
    A[YouTube URL Input] --> B[Extraction Pipeline]
    
    %% Extraction Phase
    B --> B1[Extract Subtitles / Transcript]
    B --> B2[Download Source Audio / Video]
    
    %% Processing Phase
    B1 --> C[AI Summary & Analysis Engine]
    C --> C1[Insights & Highlights]
    C --> C2[Step-by-Step Tutorial]
    C --> C3[Suggested Action Plan]
    
    %% Media Synthesis
    C1 & C2 & C3 --> D[Text-to-Speech Engine]
    D --> E[Synthesized Audio File]
    
    %% Publishing Phase
    E --> F1[Podcast RSS Feed Generator]
    C1 & C2 & C3 & B2 --> F2[WordPress REST API]
    
    %% Target Destinations
    F1 --> G1[Self-hosted Podcast Feed / Castopod]
    F2 --> G2[WordPress Post / Media Library]
    
    %% Storage
    G1 & G2 --> H[(Server Storage / Disk)]
```

---

## 2. Tool Analysis & Recommendations

To build this pipeline on a self-hosted server, the following tools are recommended for each stage of the process:

### A. Subtitle & Video Extraction
*   **[youtube-transcript-api](https://github.com/jdepoorter/youtube-transcript-api) (Python Library):**
    *   *Role:* Instantly retrieves official or auto-generated YouTube subtitles in text format without needing to download the actual video or audio first. Very lightweight and fast.
*   **[yt-dlp](https://github.com/yt-dlp/yt-dlp):**
    *   *Role:* The gold-standard command-line tool to download the video file (or extract audio directly to MP3/M4A) if we need to archive the media or use the original audio track.

### B. Summary & Analysis (AI Engine)
*   **Cloud API Option (Gemini 1.5 Flash / Pro API):**
    *   *Role:* Best for processing long transcripts (Gemini has a 1M+ token window) and structuring the output as JSON (Insights, Tutorial, Highlights, Action Plan). Very low cost.
*   **Local / Self-hosted Option (Ollama with Llama 3 or Mistral):**
    *   *Role:* Runs entirely on your own server. Requires a decent CPU or GPU. Excellent for complete privacy, though limited by local hardware speeds.

### C. Text-To-Speech (TTS) Engine
*   **[Kokoro-82M](https://github.com/hexgrad/kokoro) (Recommended):**
    *   *Role:* A state-of-the-art, lightweight (82M parameters) model that synthesizes highly natural, studio-quality voices. 
    *   *Why:* Incredible speed on standard CPUs, tiny storage footprint, and sound quality matching cloud providers (like ElevenLabs). Can be run in Docker (e.g., `remsky/kokoro-fastapi`).
*   **[Piper](https://github.com/rhasspy/piper):**
    *   *Role:* Extremely fast, highly optimized CPU-only text-to-speech. Excellent if server compute power is very low (e.g., Raspberry Pi or lightweight VM).
*   **[XTTS-v2](https://github.com/coqui-ai/TTS):**
    *   *Role:* Best if you want to clone your own voice or specific voices using a 5-second sample. Requires a dedicated NVIDIA GPU for fast rendering.

### D. WordPress Integration
*   **WordPress REST API:**
    *   *Role:* Built natively into WordPress. Allows the automation script to authenticate via Application Passwords, upload the synthesized audio, and publish a new post containing the embedded YouTube player, text summary, and an audio player.
*   **[Selfhost Podcasting Plugin](https://wordpress.org/plugins/selfhost-podcasting/) / Seriously Simple Podcasting:**
    *   *Role:* Handles the generation of a clean, podcast-compliant RSS feed directly from your WordPress media library, saving you from hosting a separate service.

### E. Podcast Feed Platforms (Alternative to WordPress RSS)
*   **[Podcast Generator](https://podcastgenerator.net/):**
    *   *Role:* A simple, self-hosted PHP script. You copy audio files into a directory, and it automatically updates a podcast RSS feed.
*   **[Castopod](https://castopod.org/):**
    *   *Role:* A complete self-hosted podcast platform. Includes advanced analytics, fediverse integration, and a modern web interface.

### F. Pipeline Orchestration
*   **Python + Docker Compose:**
    *   *Role:* Tie everything together in a Docker container using a script that coordinates fetching, summarizing, TTS generation, and uploading.
*   **[n8n](https://n8n.io/) (Self-Hosted Workflow Automation):**
    *   *Role:* Visual workflow builder. Can connect a webhook (e.g., "new URL submitted") to YouTube extractors, OpenAI/Gemini nodes, and WordPress REST API.

---

## 3. Server Capacity & Design Planning

Since everything will be saved on your server, storage and compute capacity are the key limiting factors.

### A. Storage Calculations (Per 10-Minute YouTube Video)
| Data Type | Format | Average Size | Notes |
| :--- | :--- | :--- | :--- |
| **Subtitle/Transcript** | Plain Text / JSON | ~30 KB | Minimal impact. |
| **AI Text Summaries** | Markdown / WordPress DB | ~15 KB | Stored in WordPress database. |
| **Synthesized Summary Audio** | MP3 (128kbps mono) | ~4 MB | TTS reading a 3-minute summary. |
| **Original Video File (Optional)** | MP4 (720p) | ~100–150 MB | Only if you choose to archive the video locally. |
| **Original Audio File (Optional)** | MP3 (128kbps) | ~10 MB | Only if you want to host the original audio. |

*   **Recommendation:** Do not host the original video files on your server. Embed the YouTube video iframe on WordPress (saving disk space and bandwidth) and only host the **synthesized TTS audio** (4MB per episode) and **metadata text**. 
*   **Capacity:** 1 GB of storage can hold ~250 podcast episodes of TTS audio.

### B. Compute Requirements
*   **AI Inference:** If using cloud APIs (Gemini/OpenAI), compute is offloaded. If running locally with Ollama (Llama 3), you will need at least **8GB RAM** and a multi-core CPU (ideally GPU-accelerated).
*   **TTS Synthesis (Kokoro):** Kokoro generates audio in a few seconds on a basic multi-core CPU. It does not require a heavy GPU, making it excellent for budget servers.

---

## 4. Phased Implementation Plan

### Phase 1: Local Python CLI (Proof of Concept)
1. Write a script using `youtube-transcript-api` to pull transcripts.
2. Send the transcript to Gemini API with a system prompt specifying the structure:
   * *Insights, Step-by-Step Tutorial, Special Highlights, Suggested Action Plan*.
3. Run the result through local `Kokoro` (or Piper) in Python to generate an `episode.mp3` file.

### Phase 2: WordPress & Podcast Automation
1. Set up a local test WordPress site and generate an Application Password.
2. Use Python's `requests` library to upload `episode.mp3` to the WordPress Media Library.
3. Post the formatted Markdown summary to WordPress, attaching the uploaded audio block.
4. Set up the **Selfhost Podcasting** plugin to auto-include the audio in the RSS feed.

### Phase 3: Containerization & UI
1. Bundle the script and Kokoro engine into a single `docker-compose.yml`.
2. (Optional) Create a simple web interface (HTML/JS) or use an **n8n** webform node where you paste the YouTube link and hit "Generate."

---

## 5. Structured Workflows (n8n) vs. AI Agent Orchestration

When automating a multi-step pipeline (Extract -> Summarize -> TTS -> Upload), you have two main approaches: **Structured Workflows (like n8n)** and **AI Agent Orchestration**. Here is how to repeatedly run this using an AI agent without typing instructions every time.

### A. The Agent Skill / Custom Instruction File (Best for Agent Autonomy)
If you want the AI agent (e.g., Claude Code or Gemini CLI) to execute the step-by-step commands on your server, you can define a **declarative markdown instruction file** (an "Agent Skill") in your Obsidian vault.

*   **How it works:** Create a file like `c:\Users\joech\OneDrive\obsidian\learning\07-AI tricks\AI Agent Skills\YouTube_to_Podcast_Runner.md`.
*   **What it contains:**
    ```markdown
    # Skill: YouTube to Podcast and WordPress Automation
    Run this skill when the user requests to summarize a YouTube video and convert it to a podcast/WordPress post.
    
    ## Steps:
    1. Run `python C:\scripts\get_transcript.py <youtube_url>` to extract the subtitle file.
    2. Read the extracted transcript text.
    3. Use your LLM capability to generate: Insights, Step-by-Step Tutorial, Highlights, Action Plan.
    4. Save the generated text as Markdown.
    5. Run `python C:\scripts\generate_tts.py <text_file>` to produce the summary audio.
    6. Run the WordPress upload script: `python C:\scripts\wp_upload.py --audio <audio_path> --text <text_path>`.
    ```
*   **Trigger command:** You simply type:
    > "Run the YouTube to Podcast skill on: https://youtube.com/..."
    The agent will read the instruction file from your workspace, parse the steps, and execute the terminal commands.

### B. The Script Wrapper Pattern (Recommended for Reliability)
Instead of forcing the agent to execute 5–6 individual terminal steps (which increases token consumption and the chance of a command failing), you can compile the logic into a single **Python automation script** or **Docker image**.

*   **How it works:** You write a wrapper script `run_pipeline.py`.
*   **Trigger command:** You tell the agent:
    > "Run python run_pipeline.py https://youtube.com/..."
*   **Why it's better:** The agent acts as a simple trigger/verifier. The code handles the execution deterministically, and the agent just reviews the output to make sure it succeeded.

### C. The Webhook/n8n Hybrid Pattern (Best of Both Worlds)
If you already have a functional n8n workflow on `192.168.2.118:5678`:
1. Expose a **Webhook node** as the entry point of your n8n workflow that accepts a JSON body: `{"youtube_url": "..."}`.
2. In your Obsidian vault, document a simple CLI command wrapper (e.g., in a `Tools.md` or `n8n_commands.md` file):
   ```bash
   curl -X POST https://my-n8n-tunnel.hellojoe.pro/webhook/hnzyG25iRQPbAYgw -H "Content-Type: application/json" -d '{"youtube_url":"<URL>"}'
   ```
3. You can tell the agent: 
   > "Trigger the n8n podcast workflow for <URL>"
   The agent will read your command template, fill in the URL, run the `curl` command, and monitor the n8n execution.

---

## 6. Blueprint: Telegram-Triggered YouTube-to-WordPress n8n Workflow

This is a design blueprint for a brand-new n8n workflow (not modifying the old one) triggered by a Telegram Bot. It uses the free and safe `youtube-transcript-api` to fetch subtitles, queries local Ollama for the AI summary, checks for duplicates, and handles errors gracefully with automatic retries and alerts.

### A. Core Workflow Nodes & Logic

```mermaid
graph TD
    %% Trigger & Init
    T1[Telegram Trigger] --> T2{Is YouTube Link?}
    T2 -- No --> T_Ignore[Ignore / Send Help Msg]
    T2 -- Yes --> T3[Telegram: Send 'Processing...']
    
    %% Duplicate Check
    T3 --> D1[HTTP Request: WordPress REST API Search]
    D1 --> D2{Post Exist by Title?}
    D2 -- Yes --> D_Stop[Telegram: Send 'Duplicate Post' Alert]
    D2 -- No --> D3{Is '/podcast' Keyword Present?}
    
    %% Subtitle Extraction
    D3 --> E1[Execute Command: youtube-transcript-api]
    
    %% AI Processing
    E1 --> AI1[Ollama: Llama3/Mistral Summary]
    
    %% Publishing
    AI1 --> W1[HTTP Request: Create WordPress Post]
    
    %% Optional Podcast Path
    W1 --> P1{Generate Podcast? - /podcast checked}
    P1 -- No --> F1[Telegram: Send Completion Outline]
    P1 -- Yes --> P2[HTTP Request: Check Podcast Gen Duplicates]
    P2 --> P3{Audio Exist?}
    P3 -- Yes --> F1
    P3 -- No --> P4[Execute Command: Kokoro/Piper TTS]
    P4 --> P5[FTP/HTTP: Upload to Podcast Gen]
    P5 --> F1
    
    %% Error Handling
    ANY_NODE[Any Node Fails] --> |After 3 Retries / 5m| ER1[Error Trigger Node]
    ER1 --> ER2[Telegram: Send Error & Step Alert]
```

### B. Detailed Node Specifications

#### 1. Telegram Trigger
*   **Trigger:** On Message Received.
*   **Filter:** `{{ $json.message.text.contains("youtube.com") || $json.message.text.contains("youtu.be") }}`.
*   **Variables Extracted:**
    *   `youtube_url`: The extracted link.
    *   `include_podcast`: Boolean set to `true` if `$json.message.text` contains the word `podcast` or command `/podcast`.

#### 2. Telegram Send Message (Immediate Feedback)
*   **Action:** Send text message: `"Processing video... 🎥\nExtracting subtitles. Please wait."`

#### 3. WordPress Duplicate Check
*   **Node:** HTTP Request.
*   **Configuration:** 
    *   Method: `GET`
    *   URL: `https://<wordpress-site>/wp-json/wp/v2/posts?search={{ encodeURIComponent($node["Telegram Trigger"].json.video_title) }}`
*   **Switch Node:**
    *   If response length `> 0`: Send Telegram message `"⚠️ This video has already been published to WordPress. Aborting to avoid duplicates."` and exit.
    *   Otherwise: Continue.

#### 4. Subtitle Extraction (`youtube-transcript-api`)
*   **Node:** Execute Command (runs in your local server's Docker shell).
*   **Command:** `python3 -m youtube_transcript_api {{ $node["Telegram Trigger"].json.video_id }} --format text`
*   *Security Note:* `youtube-transcript-api` is **100% free and safe**. It requires no API keys, runs completely locally on your machine, and performs standard HTTPS GET requests to YouTube's public endpoints.

#### 5. Ollama AI Generator
*   **Node:** HTTP Request (or Ollama integration node).
*   **URL:** `http://192.168.2.118:11434/api/generate` (Ollama's local API).
*   **Model:** `llama3` or `mistral`.
*   **Prompt:** Passes the extracted transcript and instructs the AI to generate the summary according to your upcoming instructions.

#### 6. WordPress Publisher
*   **Node:** HTTP Request (WP REST API).
*   **Method:** `POST` to `/wp-json/wp/v2/posts`.
*   **Content:** Sets the post Title as the Video Title, and embeds the YouTube video iframe at the top, followed by the AI-generated Summary and the Subtitles in a collapsible `<details>` HTML block.

#### 7. Optional: Podcast Check & Generation
*   **Condition:** Only triggers if `include_podcast == true`.
*   **Check:** Checks your Podcast Generator directory (via SSH/FTP/local mount) to see if an audio file named `{{ video_id }}.mp3` already exists.
*   **TTS Run:** If it doesn't exist, executes local TTS (`Kokoro` or `Piper`) to convert the summary text to MP3, then registers it in Podcast Generator.

#### 8. Final Confirmation Outline (Telegram Send Message)
*   **Action:** Send confirmation containing:
    ```markdown
    ✅ **Workflow Complete!**
    
    *   **Video:** [Video Title] (Link: [YouTube URL])
    *   **WordPress Post:** Created successfully.
    *   **Subtitle Status:** Saved inside the post.
    *   **Podcast Status:** [Generated & uploaded / Skipped]
    ```

### C. Error Handling & Retry Policies
To ensure the workflow never hangs silently:
*   **Node Retry Settings:** For critical nodes (WordPress API, Ollama, TTS, Subtitle download), set the node's settings to:
    *   *Retry on Fail:* **True**
    *   *Maximum Retries:* **3**
    *   *Delay between Retries:* **5 minutes** (300,000 ms)
*   **Error Trigger Node:** Create a global **Error Trigger** node connected to a Telegram Send Message node.
    *   *Output message:* `"❌ **Workflow Failed**\n*Node:* {{ $json.execution.error.nodeName }}\n*Error:* {{ $json.execution.error.message }}\n*Time:* {{ $json.execution.error.timestamp }}"`

