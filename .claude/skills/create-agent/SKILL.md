---
name: create-agent
description: Interactive wizard that creates or updates a project subagent in .claude/agents/. Use when the user asks to add, create, update, or edit a subagent, or invokes /create-agent. Replaces the removed /agents wizard.
---

# Create or update a subagent

Walk the user through a short interview, then write one Markdown file to `.claude/agents/<name>.md`. Ask one group of questions at a time, and offer sensible defaults so the user can just press enter.

## Step 1: Create or update?

List the existing agents with `Glob` on `.claude/agents/*.md`. If the user picks one to update, `Read` it first and keep its values as the defaults for each question below.

## Step 2: Gather the fields

Ask these, in order:

1. **Name**: lowercase, hyphenated, unique among the existing files (e.g. `api-tester`).
2. **Purpose**: one sentence on when Claude should delegate to this agent. This becomes `description`. Make it specific, because Claude picks agents from this line.
3. **Tools**: which tools it needs. Offer these choices:
   - Read-only: `Read, Grep, Glob, Bash`
   - Can edit: `Read, Grep, Glob, Bash, Edit, Write`
   - Browser testing: add the `mcp__playwright__browser_*` tools
   - All tools (omit the `tools` line)
4. **Model**: `sonnet` (default), `haiku` for fast simple tasks, or `opus` for hard reasoning.
5. **Instructions**: the job it should do, its rules (e.g. "do not edit files"), and the files or conventions it must follow. Point at this project's real files: `src/context/`, `src/contexts/`, `src/services/`, `src/components/ProtectedRoute.jsx`, and `src/App.jsx`.

Do not invent answers. If the user skips a question, use the default and say so.

## Step 3: Write the file

Use this format:

```markdown
---
name: <name>
description: <purpose>
tools: <comma-separated list, omit for all tools>
model: <sonnet|haiku|opus>
---

<instructions as short, direct sentences; include the process and what to report>
```

Write to `C:\Users\DELL\Desktop\Claude Project\start\start\job-portal-ui\.claude\agents\<name>.md`. If the file already exists, show the user the diff and ask before overwriting.

## Step 4: Confirm

Show the final file contents. Tell the user the agent is available now through the Agent tool as `<name>`. Remind them it is not committed yet. Commit or leave it uncommitted only if they ask.
