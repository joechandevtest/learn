How to talk to AI, all the tricks, they are all about clarity, express yourself well.

# Stop chatting
write: “
Task = X (Steps to follow, expect output shape), 
Audience = Y (role),
Constraints = Z” 
in your own notes, then turn that into a single prompt.

>[!Example]
“You are a senior operations consultant advising a small logistics company in Vancouver. First, ask 3 clarifying questions. Then propose a 3-step plan. Output in markdown with headings and bullet points.”
# Persona - WHO, for WHOM
who is answering this?
Where is the source of knowledge coming from? - Narrow to the related domain, no soulless answer
What is the perspective?


# Context - WHAT are the facts
What does it need to know?
- Real-world facts (your business, market, tech stack, current state).
- Constraints (budget, geography, fleet size, time, tools available).
- Permission to fail (If information is missing or uncertain, say ‘I don’t know’ and list what you would need to answer accurately.)


# Reasoning
## Chain-of-thought (C.O.T.)
How the logic will flow
How would we do or describe this process to someone else?
- “Think step-by-step. First list your assumptions, then outline options, then choose the best and explain why before giving the final answer.”
- Turn on any “extended thinking / reasoning” setting 

## Trees-of-thought 
“Generate 3 different approaches (A, B, C). Evaluate pros/cons of each, then synthesize a final hybrid approach and explain why you chose it.”​​

## Playoff / battle of the bots
“Have Persona A (operations lead) and Persona B (finance lead) each propose a plan. Then Persona C (critical COO) critiques both and produces a final combined recommendation.”​​

# Few shot - WHAT goods look like

Two levers:

- Output spec:    
    - Word count: “under 250 words,” “one screen of text.”
	- Structure: “Use sections: Context, Options, Recommendation, Risks.”
	- Style: “Direct, low-fluff, decision-focused, no motivational language.”

- Give example of output, “Follow this structure and tone, but adapt to the new problem below.”


Extended Reading/ Reference:
https://academy.openai.com/public/tags/prompt-packs-6849a0f98c613939acef841c
https://drayseozturk.org/2025/02/05/prompting/


# Build a Library of Prompts
#prompt #structural_speaking

# Prompting Formula





[如何用 Claude Code 组建 24 小时在线的 AI Agent 员工团队 - YouTube](https://www.youtube.com/watch?v=QI-5-pxw-MY)
/command in Claude Code
claude.md as orchestra that write the rule of game

team member
Role
Tasks
Skills
Output: