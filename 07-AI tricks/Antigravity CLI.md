
Create new skills
  Workspace: G:/My Drive/Foodie/.agents/skills/{skill_name}/SKILL.md
  Global:    ~/.gemini/antigravity-cli/skills/{skill_name}/SKILL.md
  Shared:    ~/.gemini/skills/{skill_name}/SKILL.md

Built-in skills · From ~/.gemini/antigravity-cli/skills/skills.json
  google-workspace:clear-schedule: Clear all events for a specific date or range by deleting or declining them
  google-workspace:get-schedule: Show your schedule for today, or the date specified
  google-workspace:gmail: CRITICAL: You MUST activate this skill BEFORE composing, sending, drafting, or searching e...
  google-workspace:google-calendar: CRITICAL: You MUST activate this skill BEFORE creating, querying, or managing ca...
  google-workspace:google-chat: CRITICAL: You MUST activate this skill BEFORE sending, reading, or managing Google C...
  google-workspace:google-docs: CRITICAL: You MUST activate this skill BEFORE creating, editing, or managing Google ...
  google-workspace:google-sheets: Activate this skill when the user wants to find, read, or analyze Google Sheets sp...
  google-workspace:google-slides: Activate this skill when the user wants to find, read, or extract content from Goo...
› google-workspace:search: Searches for emails in Gmail matching a query.

Create New Agents
  Workspace: G:/My Drive/Foodie/.agents/agents/{agent_name}/agent.json
  Global: C:\Users\joech\.gemini\antigravity-cli\agents\{agent_name}\agent.json



 Important Note for Hermes/WSL2
  Since your Foodie Hermes Agent is running in WSL2, the Windows CLI migration won't automatically affect the Linux
  service. However, because we used a shared credentials.json on the Windows host for the Google Workspace MCP, that
  connection will remain stable.

## Clarifying Directory Structure
  The reason both paths work and are interchangeable is due to cross-agent compatibility and a
  unified loading mechanism in the CLI runner tools.

  Here is exactly how it works under the hood:

  ### 1. Unified Skill Discovery (How the CLI scans them)
  When you start a session with a coding agent (whether it is Antigravity/Gemini or Claude Code),
  the parent CLI runner scans the workspace root for custom skills. To make things easy for you and
  ensure you don't have to keep moving folders around, the scanner is designed to look in multiple
  standard folders and load them all into a single active pool:

  •  [workspace_root]/.gemini/skills/
  •  [workspace_root]/.agents/skills/
  •  [workspace_root]/.claude/skills/

  No matter which folder they are physically placed in, the CLI loads them into the exact same
  active runtime memory.

  ### 2. Cross-Agent Compatibility (Why both paths are mentioned)

  •  .agents/skills/  is a generic, platform-agnostic directory. In some documentation or automated
  scripts, it is referenced as the default workspace path so that any agent (Gemini, Claude, or
  future models) knows where to find them.
  •  .gemini/skills/  is my specific, brand-aligned folder where I will prioritize creating and
  searching for custom configurations during my execution, while  .claude/skills/  is Claude's
  brand-aligned equivalent.

  ### What this means for you:

  • No broken references: If an automation script creates a skill in  .agents/skills/  or  .
  gemini/skills/ , they both register seamlessly in my active skill pool.
  • Organization: You can keep all your active customized skills in  G:\My Drive\Foodie\.
  gemini\skills  (where they are currently organized) and they are perfectly positioned for me to
  use in this workspace.