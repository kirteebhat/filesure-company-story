# Claude Code helper: Read docs on sharing sessions

> **Privacy-protected copy, not the original export.** Personal and work details, and the computer's name and model, were replaced with labels in square brackets, private folder listings were replaced with a note, and some images are left out. Messages are not summarised or reworded, and are in their original order, up to 27 December 2026, 15:42 IST. See [README.md](../README.md) for what was changed and what is missing.
>
> Headings, labels and notes in this style were added for reading. Lines starting `<!-- copy` record the length of each item in this copy.
>
> Claude started this helper during the main conversation. The user did not type in it.

---

### 1. Task given to the helper by Claude

*2026-12-26 23:37:57 IST · saved record 1*

<!-- copy line=1 part=0 field="text" bytes=1226 fenced=1 -->
```text
Read these official pages and answer the questions. For each answer give a short verbatim quote and the URL it came from. If a page fails to load or does not answer a question, say so plainly; do not answer from memory.

Pages:
1. https://code.claude.com/docs/en/claude-code-on-the-web
2. https://code.claude.com/docs/en/commands
3. https://code.claude.com/docs/en/remote-control
4. https://support.claude.com/en/articles/10593882-sharing-and-unsharing-chats
5. https://code.claude.com/docs/en/changelog (only look for entries about sharing a session or conversation, or a /share command)

Questions:
A. Is there an official command or feature that creates a share link for a LOCAL Claude Code session (terminal or VS Code extension)? Is there a /share command? What exactly does /export do?
B. For cloud sessions on claude.ai/code: how is a session shared, what visibility options exist on Pro and Max plans, and must a viewer be signed in?
C. Can an existing local CLI session and its history be uploaded or moved to claude.ai and then shared? Can a Remote Control session be shared with other people or publicly?
D. For ordinary claude.ai chats: how is a chat shared, and can someone without a Claude account open the link?
```

---

### 2. Automatic note

*2026-12-26 23:37:57 IST · saved record 2*

<!-- copy line=2 part=0 field="text" bytes=341 fenced=1 -->
```text
<system-reminder>
Your final report is delivered through SubagentHandback: when your work is complete, call SubagentHandback({message: <your full report>}). The call ends your run, so make it your last step. Only a SubagentHandback call reaches your caller as your result; plain text you write at the end is not delivered.
</system-reminder>
```

---

### 3. Claude

*2026-12-26 23:37:59 IST · saved record 13 · model claude-haiku-5-5*

<!-- noreasoning line=13 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 4. Claude

*2026-12-26 23:37:59 IST · saved record 14 · model claude-haiku-5-5*

Tool call: **WebFetch** · call `[TOOL CALL 1099]`

`prompt`:

<!-- copy line=14 part=0 field="input:prompt" bytes=323 fenced=1 -->
```text
Answer these questions from the page, quoting exact wording (short quotes, 125 characters max each). (1) How is a cloud session shared on claude.ai/code? (2) What visibility/sharing options exist for Pro and Max plans? (3) Must a viewer be signed in to view a shared session? Also note if any part of the page was not read.
```

<!-- copy line=14 part=0 field="input-rest" bytes=68 fenced=1 -->
```json
{
 "url": "https://code.claude.com/docs/en/claude-code-on-the-web"
}
```

---

### 5. Claude

*2026-12-26 23:38:00 IST · saved record 15 · model claude-haiku-5-5*

Tool call: **WebFetch** · call `[TOOL CALL 1100]`

`prompt`:

<!-- copy line=15 part=0 field="input:prompt" bytes=409 fenced=1 -->
```text
Answer these questions from the page, quoting exact wording (short quotes, 125 characters max each). (1) Is there a /share command? Quote its entry if present. (2) What exactly does /export do? Quote its description. (3) Is there any command or feature that creates a share link for a local session? Also list any entries related to sharing, remote, or web sessions. Note if any part of the page was not read.
```

<!-- copy line=15 part=0 field="input-rest" bytes=54 fenced=1 -->
```json
{
 "url": "https://code.claude.com/docs/en/commands"
}
```

---

### 6. Claude

*2026-12-26 23:38:01 IST · saved record 16 · model claude-haiku-5-5*

Tool call: **WebFetch** · call `[TOOL CALL 1101]`

`prompt`:

<!-- copy line=16 part=0 field="input:prompt" bytes=442 fenced=1 -->
```text
Answer these questions from the page, quoting exact wording (short quotes, 125 characters max each). (1) What is Remote Control and how does it work? (2) Can a Remote Control session be shared with other people, or made public? Quote any sentence about sharing, viewers, or access. (3) Can an existing local CLI session and its history be uploaded or moved to claude.ai? Quote any relevant sentence. Note if any part of the page was not read.
```

<!-- copy line=16 part=0 field="input-rest" bytes=60 fenced=1 -->
```json
{
 "url": "https://code.claude.com/docs/en/remote-control"
}
```

---

### 7. Claude

*2026-12-26 23:38:02 IST · saved record 17 · model claude-haiku-5-5*

Tool call: **WebFetch** · call `[TOOL CALL 1102]`

`prompt`:

<!-- copy line=17 part=0 field="input:prompt" bytes=340 fenced=1 -->
```text
Answer these questions from the page, quoting exact wording (short quotes, 125 characters max each). (1) How is a chat shared (steps, buttons, menus)? (2) Can someone without a Claude account open a shared chat link? Quote the sentence that answers this. (3) Can shared chats be unshared, and how? Note if any part of the page was not read.
```

<!-- copy line=17 part=0 field="input-rest" bytes=89 fenced=1 -->
```json
{
 "url": "https://support.claude.com/en/articles/10593882-sharing-and-unsharing-chats"
}
```

---

### 8. Claude

*2026-12-26 23:38:02 IST · saved record 18 · model claude-haiku-5-5*

Tool call: **WebFetch** · call `[TOOL CALL 1103]`

`prompt`:

<!-- copy line=18 part=0 field="input:prompt" bytes=330 fenced=1 -->
```text
Only look for changelog entries about sharing a session or conversation, or a /share command. For each matching entry, quote the entry text (short quote, 125 characters max) and give its version number and date if shown. If no entries match, say so plainly. Also say whether the page was fully read, and if it was cut off, say so.
```

<!-- copy line=18 part=0 field="input-rest" bytes=55 fenced=1 -->
```json
{
 "url": "https://code.claude.com/docs/en/changelog"
}
```

---

### 9. Tool result

*2026-12-26 23:38:04 IST · saved record 19*

Tool: **WebFetch** · call `[TOOL CALL 1102]`

<!-- copy line=19 part=0.0 field="result" bytes=11135 fenced=1 -->
```text
Fetched https://support.claude.com/en/articles/10593882-sharing-and-unsharing-chats from a non-preapproved source (HTTP 200 OK, text/html, 10879 characters).
<fetched-web-content>
Share and unshare chats | Claude Help Center

[Skip to main content](#docs-main)

[![](https://downloads.intercomcdn.com/i/o/lupk8zyo/943325/c8d14176c0425c5008e74ab6f0ec/e857ae2291773374591d56c72f73f35e.png)](/en/)

[API docs](https://docs.claude.com/en/docs/intro)[Release notes](https://support.claude.com/en/articles/12138966-release-notes)[How to get support](https://support.claude.com/en/articles/9015913-how-to-get-support)

EnglishFrançaisDeutschBahasa IndonesiaItaliano日本語한국어PortuguêsPусский简体中文Español繁體中文

English

Search⌘K

*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938300/973c6ca7d4e976daf15ed134dd98/141413.svg)Claude](https://support.claude.com/en/collections/4078531-claude "Claude")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938301/38ac2cf80abb9aeb3af2b9bef14b/141413.svg)Pro, Max, and Ultra plans](https://support.claude.com/en/collections/5953830-pro-max-and-ultra-plans "Pro, Max, and Ultra plans")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938303/bd2bb85ba160e836164722a24249/141413.svg)Team and Enterprise plans](https://support.claude.com/en/collections/9387370-team-and-enterprise-plans "Team and Enterprise plans")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938304/5ffb4feea1e2b255910fc58e99d4/141413.svg)Identity management (SSO, JIT, SCIM)](https://support.claude.com/en/collections/17270717-identity-management-sso-jit-scim "Identity management (SSO, JIT, SCIM)")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938305/82c5bcb41f8e2bd785c0eb70f331/141413.svg)Claude Cowork](https://support.claude.com/en/collections/19667525-claude-cowork "Claude Cowork")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938306/369fee943d6bccaf717f37dc2f67/141413.svg)Claude Code](https://support.claude.com/en/collections/14445694-claude-code "Claude Code")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938307/fa132ef7a8309dae7de43cfb255a/141413.svg)Claude Desktop](https://support.claude.com/en/collections/16163169-claude-desktop "Claude Desktop")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938308/b28bba196793ef62db6f92187ce8/141413.svg)Claude Mobile apps](https://support.claude.com/en/collections/9387080-claude-mobile-apps "Claude Mobile apps")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938309/4becad479ed9755dc0a561a64e19/141413.svg)Claude API and Console](https://support.claude.com/en/collections/5370014-claude-api-and-console "Claude API and Console")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938310/fc1b2b288ad56a87197b85e8d8bc/141413.svg)Connectors](https://support.claude.com/en/collections/15399129-connectors "Connectors")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938311/0ed8318ca7ceb7754cad55808a88/141413.svg)Claude in Chrome](https://support.claude.com/en/collections/18031491-claude-in-chrome "Claude in Chrome")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938314/acd6815491163db4c65734007fac/141413.svg)Claude for Education](https://support.claude.com/en/collections/12630177-claude-for-education "Claude for Education")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938313/7688fef0ae55bbeb469de0fa7556/141413.svg)Privacy and legal](https://support.claude.com/en/collections/4078534-privacy-and-legal "Privacy and legal")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938315/93439536bbfa052d2e231211d48c/141413.svg)Safeguards](https://support.claude.com/en/collections/4078535-safeguards "Safeguards")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938316/868fe8577ba4ba9e65d00791433e/141413.svg)Amazon Bedrock](https://support.claude.com/en/collections/4078537-amazon-bedrock "Amazon Bedrock")
    

[All Collections](/en/)[Claude](https://support.claude.com/en/collections/4078531-claude)[Conversation management](https://support.claude.com/en/collections/18031977-conversation-management)Share and unshare chats

Share and unshare chats
=======================

Updated over a week ago

Copy for LLM

Learn how to create shareable links to your chats with Claude. While chats are always private by default, you can easily create snapshots of your conversations to share via direct link. This guide walks you through the process of sharing and unsharing chats.

**Note:** Sharing a Claude Code cloud session works differently: people with the link also see messages added later and tool output, until you stop sharing. See **[Share a cloud or Remote Control session](https://code.claude.com/docs/en/share-sessions)**.

Share chats
-----------

To share a chat:

1.  Click "Share" in the upper right corner of your chat. If you don't see it, click the three-dot menu "···" next to the chat's title and select "Share session" or "Share chat."
    
2.  Click the "Copy link" button in the pop out to copy a shareable link.
    

If you share a chat with a public link, anyone with the link can view the chat snapshot. To invite only certain people by email, see **[Share a chat with specific people](https://support.claude.com/en/articles/16762496-share-a-chat-with-specific-people)**. The chat snapshot includes all messages that were sent before you shared the chat, including any artifacts. Messages you send afterward stay private unless you open the share dialog and click "Update shared chat."

For some newer chats, "Share" first makes a copy of the chat in your chat list, and you share the copy. The copy leaves out files, images, artifact content, most tool results, and sometimes long pasted text. It keeps most steps Claude took, with details such as commands, file names, file captions, and image prompts. Some chats can't be shared yet, even as a copy, or can only be shared on the web.

*   **To include new messages on the web or Claude Desktop:** Click "Share" in the original chat again, click "Copy and open," then click "Update" in the copy's share dialog. If you changed the copy, this may make a new one, and the earlier link stays on.
    
*   **To stop sharing:** Unshare each copy from the copy itself or from **[Settings > Privacy](https://claude.ai/settings/data-privacy-controls)**. Deleting the original chat turns off its copies' links. It also deletes the copies, unless you changed them (for example, by pinning, archiving, or rating them).
    

**Note:** Users on Team and Enterprise plans can't share chats publicly. By default, they can share only with other members of the same organization. An admin can also allow them to invite specific people outside it. Learn more in **[Share a chat with specific people](https://support.claude.com/en/articles/16762496-share-a-chat-with-specific-people#h_c3551baed0)** and **[Project visibility and sharing](https://support.claude.com/en/articles/9519189-project-visibility-and-sharing)**.

### Share chats with files or MCP integrations

When sharing chats that include uploaded files or MCP (Model Context Protocol) integrations, it's important to understand what information is included in the shared snapshot.

**Attached files:** If you share a chat that contains an attached file, the file itself isn't included in the shared snapshot and remains private, with one exception: on Team and Enterprise plans, members of your organization may be able to open the chat's files and continue the chat on their own. If they continue it, they keep a copy of its files.

**MCP tool calls:** When sharing chats that use MCP integrations, the raw data retrieved from MCP tool calls remains hidden in the shared snapshot. The underlying tool call data stays private. Copies of some newer chats can show details like connector names.

This keeps raw tool data out of the snapshot.

If Claude used your linked accounts in Personal Finance, the snapshot shows your messages and Claude’s responses, including any figures from your accounts. It can also show a chart or artifact that Claude made, figures included. Learn more in **[Use Personal Finance in Claude](https://support.claude.com/en/articles/18185620-use-personal-finance-with-claude)**.

Unshare chats
-------------

To unshare a chat:

1.  Click "Share" in the upper right corner of your chat. If you don't see it, click the three-dot menu "···" next to the chat's title and select "Share session" or "Share chat."
    
2.  Click the visibility dropdown.
    
3.  Change the chat from "Public" to "Private" to disable the direct link.
    

Manage shared chats
-------------------

You can review a log of shared chats by navigating to **[Settings > Privacy](https://claude.ai/settings/data-privacy-controls)**. Find the **Your data** section and click “Manage” next to **Shared chats**.

This will open a **Shared chats** modal listing the title, date shared, and link to each chat, allowing you to easily review and access all your previously-shared content. From here, you also have the option to click "Unshare" next to each listed chat to revoke access to the last snapshot you shared.

If you don’t have any shared chat snapshots, the **Shared chats** modal will show "No shared content found."

Did this answer your question?

Disappointed ReactionNeutral ReactionSmiley Reaction

Related Articles
----------------

*   [Share artifacts](https://support.claude.com/en/articles/9547008-share-artifacts)
*   [Custom visuals in chat and Cowork](https://support.claude.com/en/articles/13979539-custom-visuals-in-chat-and-cowork)
*   [Public links for shared chats](https://support.claude.com/en/articles/16762437-public-links-for-shared-chats)
*   [Share a chat with specific people](https://support.claude.com/en/articles/16762496-share-a-chat-with-specific-people)
*   [Move from standalone Claude Design to Claude](https://support.claude.com/en/articles/17440474-move-from-standalone-claude-design-to-claude)

On this page

*   [Share chats](#h_788cea0dc7)
*   [Unshare chats](#h_0f38f93ff1)
*   [Manage shared chats](#h_21e52f8182)

[![Claude Help Center](https://downloads.intercomcdn.com/i/o/487548/17213f6a445c8e6e874b1f4b/fad85208982e639d11b9108df895a293.png)](/en/)

*   [Product](https://www.anthropic.com/product)
*   [Research](https://www.anthropic.com/research)
*   [Company](https://www.anthropic.com/company)
*   [News](https://www.anthropic.com/news)
*   [Careers](https://www.anthropic.com/careers)

*   [Terms of Service - Consumer](https://www.anthropic.com/terms)
*   [Terms of Service - Commercial](https://www.anthropic.com/legal/commercial-terms)
*   [Privacy Policy](https://www.anthropic.com/privacy)
*   [Usage Policy](https://www.anthropic.com/aup)
*   [Responsible Disclosure Policy](https://www.anthropic.com/responsible-disclosure-policy)
*   [Compliance](https://trust.anthropic.com/)
</fetched-web-content>
```

---

### 10. Tool result

*2026-12-26 23:38:08 IST · saved record 20*

Tool: **WebFetch** · call `[TOOL CALL 1099]`

<!-- copy line=20 part=0.0 field="result" bytes=41437 fenced=1 -->
````text
Fetched https://code.claude.com/docs/en/claude-code-on-the-web (HTTP 200 OK, text/markdown, 53466 characters, truncated to the first 39933, then a model-extracted summary of the rest).
<fetched-web-content>
---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://code.claude.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

> ## Documentation Index
> Fetch the complete documentation index at: https://code.claude.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Use Claude Code in the cloud

> Run Claude Code sessions in the cloud from your browser, phone, Desktop app, or terminal, move them with `--cloud` and `--teleport`, and auto-fix pull requests.

> [!NOTE]
>
> Cloud sessions are available on Pro, Max, Ultra, and Team plans, and for Enterprise users with [a seat that includes Claude Code](https://support.claude.com/en/articles/11845131-use-claude-code-with-your-team-or-enterprise-plan). If [custom roles](https://support.claude.com/en/articles/13930452) govern your access, you also need a role with the cloud sessions permission to start sessions on Anthropic's infrastructure from the browser, apps, or terminal. Ask an Owner to add it to one of your roles at [**Organization settings > Roles**](https://claude.ai/admin-settings/roles).

A cloud session is a Claude Code session that runs on cloud infrastructure. By default it runs on infrastructure Anthropic manages, or on your organization's [self-hosted environment](https://code.claude.com/docs/en/self-hosted-environments) when routed there.

The session keeps running after you close your laptop, and you can check on it or steer it from any device. It counts toward your plan's usage limits alongside the rest of your Claude and Claude Code usage, and there's no separate charge for the cloud VM.

To let cloud sessions clone your code from GitHub and push branches, connect GitHub with one of the [GitHub connection methods](#github-authentication-options). If your repository is on GitLab, Bitbucket, or another host, see [Platform restrictions](#limitations) for what works.

You can start a cloud session from any of these surfaces:

* **Browser**: [claude.ai/code](https://claude.ai/code), also called Claude Code on the web
* **Mobile**: the **Code** tab in the [Claude app](https://code.claude.com/docs/en/mobile.md)
* **Desktop app**: select an environment under **Cloud** in the environment selector when you [start a session](https://code.claude.com/docs/en/desktop.md#run-long-running-tasks-in-the-cloud)
* **Terminal**: [`claude --cloud`](#from-terminal-to-cloud)
* **Cloud scheduled tasks**: [scheduled and triggered runs](https://code.claude.com/docs/en/routines.md) each run as a cloud session

Once you're set up, use this page to move work between your terminal and the cloud, manage and share sessions, turn on auto-fix for pull requests, and troubleshoot.

> [!NOTE]
>
> These cases are covered on other pages:
>
> * **Starting your first cloud session**: [Get started with cloud sessions](https://code.claude.com/docs/en/web-quickstart.md) connects GitHub and walks through a task in the browser
> * **Many cloud sessions for one body of work**: a [project](https://code.claude.com/docs/en/claude-projects.md) has Claude start and keep track of them for you
> * **Steering a local session from another device**: sessions in your terminal, IDE, or the Desktop app with **Local** selected run on your machine, and [Remote Control](https://code.claude.com/docs/en/remote-control.md) lets you reach them from your phone or browser

## Cloud environments

Every cloud session runs in a [cloud environment](https://code.claude.com/docs/en/cloud-environments.md), the saved configuration that controls network access, environment variables, and setup scripts.

* **Your first environment**: if you don't have one yet, onboarding can set up a **Default** environment with [**Limited** network access](https://code.claude.com/docs/en/cloud-environments.md#access-levels). See [The Default environment](https://code.claude.com/docs/en/cloud-environments.md#the-default-environment) for when it does
* **Which environment a session uses**: see [The Default environment](https://code.claude.com/docs/en/cloud-environments.md#the-default-environment) for how sessions choose an environment when you have more than one
* **Change what sessions can reach or run at startup**: see [Configure cloud environments](https://code.claude.com/docs/en/cloud-environments.md)
* **What's installed without any configuration**: see [Installed tools](https://code.claude.com/docs/en/cloud-environments.md#installed-tools)

## GitHub authentication options

Cloud sessions need access to your GitHub repositories to clone code and push branches. You can grant access in two ways:

| Method | How you connect | Repositories sessions can reach | Best for |
| :- | :- | :- | :- |
| **GitHub App** | Authorize the Claude GitHub App during [web onboarding](https://code.claude.com/docs/en/web-quickstart.md) | Any public repository, and private repositories that the Claude GitHub App is installed on | Browser onboarding; teams that want [Auto-fix](#auto-fix-pull-requests) |
| **`/web-setup`** | Run `/web-setup` in your terminal to send your local `gh` CLI token to your Claude account | Any repository your `gh` token can access, whether or not the Claude GitHub App is installed | Individual developers who already use `gh` |

These features depend on the Claude GitHub App being installed on the repository:

* **Auto-fix**: installing the Claude GitHub App on a repository also enables [Auto-fix](#auto-fix-pull-requests) for pull requests in it
* **Projects**: threads in a [project](https://code.claude.com/docs/en/claude-projects.md) need the Claude GitHub App installed on each repository they clone, whichever method you connected with. See [Set up GitHub access](https://code.claude.com/docs/en/claude-projects.md#set-up-github-access)

In Anthropic-hosted environments, your GitHub credentials stay encrypted on Anthropic's servers and never enter a session's VM. GitHub operations from the VM go through the [GitHub proxy](https://code.claude.com/docs/en/cloud-environments.md#github-proxy), which attaches the credential on the server side.

See [Connect from your terminal](https://code.claude.com/docs/en/web-quickstart.md#connect-from-your-terminal) for the `/web-setup` walkthrough, including what `/web-setup` stores and how to remove it.

> [!NOTE]
>
> Organizations with [Zero Data Retention](https://code.claude.com/docs/en/zero-data-retention.md) enabled can't use `/web-setup` or other cloud session features. Organizations that use [customer-managed encryption keys](https://platform.claude.com/docs/en/manage-claude/cmek) (CMEK) can't start cloud sessions either.
>
> If your organization has the [HIPAA configuration](https://code.claude.com/docs/en/hipaa-setup.md) applied, you can't use `/web-setup`. An Owner can turn on cloud sessions once the [unified HIPAA configuration](https://code.claude.com/docs/en/hipaa-setup.md#cloud-sessions-and-remote-control-under-the-hipaa-configuration) is applied, so ask an Owner whether it's applied and cloud sessions are on.

### Quick setup for Team and Enterprise

Quick setup is an organization setting that removes steps from members' GitHub and environment setup. On Team and Enterprise plans it's off by default.

Here's what changes for members when it's on:

* **`/web-setup`**: members can connect GitHub with `/web-setup`. While the setting is off, the command is hidden
* **GitHub App prompt**: browser onboarding skips the Claude GitHub App install prompt
* **First environment**: browser onboarding creates the [**Default** environment](https://code.claude.com/docs/en/cloud-environments.md#the-default-environment) for members instead of showing the environment form

An [Owner](https://code.claude.com/docs/en/server-managed-settings.md#access-control) turns it on with the **Quick setup** toggle at [**Organization settings > Claude Code**](https://claude.ai/admin-settings/claude-code).

## Move tasks between terminal and cloud

These workflows require the [Claude Code CLI](https://code.claude.com/docs/en/quickstart.md) signed in to the same claude.ai account. You can start new cloud sessions from your terminal, or pull cloud sessions into your terminal to continue locally. Cloud sessions persist even if you close your laptop, and you can monitor them from anywhere including the Claude mobile app.

> [!NOTE]
>
> From the CLI, session handoff is one-way: you can pull cloud sessions into your terminal with `--teleport`, but you can't push an existing terminal session to the cloud. The `--cloud` flag with a task description creates a new cloud session for your current repository. With `-p` and a session ID or claude.ai/code URL it instead [queues a message into that existing session](https://code.claude.com/docs/en/claude-code-on-the-web.md#send-follow-ups-from-the-cli).
>
> To send a local session from the Code tab of the [Desktop app](https://code.claude.com/docs/en/desktop.md#continue-in-another-surface) to the cloud, select **Continue in cloud** in the session menu.

### Start a cloud session from your terminal

Start a cloud session from the command line with the `--cloud` flag:

```bash theme={null}
claude --cloud "Fix the authentication bug in src/auth/login.ts"
```

This creates a new cloud session on claude.ai. The cloud VM clones your current directory's GitHub remote at your current branch, so push first if you have local commits. See [Send local repositories without GitHub](#send-local-repositories-without-github) for cases where Claude Code uploads your local repository. If the terminal prints `Branch <name> is not on GitHub`, see [Branch is not on GitHub](#branch-is-not-on-github).

`--cloud` works with a single repository at a time. The task runs in the cloud while you continue working locally.

Open the session on claude.ai or the Claude mobile app to check progress or interact directly.

If Claude asks a question and the session sits idle, you can still answer when you come back, up to [environment expiry](#environment-expired), and the session continues from your answer.

#### Tips for cloud tasks

**Plan locally, execute in the cloud**: for complex tasks, start Claude in plan mode to collaborate on the approach, then send work to the cloud:

```bash theme={null}
claude --permission-mode plan
```

In plan mode, Claude reads files, runs commands to explore, and proposes a plan before starting the work. Once you're satisfied, save the plan to the repo, commit, and push so the cloud VM can clone it.

Then start a cloud session for autonomous execution:

```bash theme={null}
claude --cloud "Execute the migration plan in docs/migration-plan.md"
```

**Run tasks in parallel**: each `--cloud` command creates its own cloud session that runs independently:

```bash theme={null}
claude --cloud "Fix the flaky test in auth.spec.ts"
claude --cloud "Update the API documentation"
claude --cloud "Refactor the logger to use structured output"
```

When a session completes, you can create a PR from claude.ai/code or [teleport](#from-cloud-to-terminal) the session to your terminal to continue working.

#### Send local repositories without GitHub

When you run `claude --cloud` with [feature-flag fetching](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching) on, Claude Code can bundle your local repository and upload it for the cloud session. For example, it uploads a repository that has no git remote, or a github.com repository without the Claude GitHub App, even if you connected GitHub with `/web-setup`.

> [!NOTE]
>
> With the [HIPAA configuration](https://code.claude.com/docs/en/hipaa-setup.md) applied, Claude Code refuses to upload a local repository.

For a full clone, the bundle includes your repository history across all branches, plus uncommitted changes to tracked files.

What happens to uncommitted changes in sensitive files depends on your platform:

* **macOS, Linux, and WSL**: Claude Code leaves uncommitted changes to files named like credentials or keys out of the upload. This includes `.env` files, Terraform `*.tfvars` files, and key files such as `id_rsa` and `*.pem`. It also leaves out uncommitted changes to files that a git filter such as Git LFS manages. A `Left on this machine:` notice names the files left out, and the session starts with the committed version of each, or without the file if none is committed.
* **Native Windows**: uncommitted changes to tracked files upload as they are, whatever the file's name. Stash or revert an edit you don't want in the cloud session before you start it.

To upload a bundle even when Claude Code would otherwise clone from the remote, set `CCR_FORCE_BUNDLE=1`:

```bash theme={null}
CCR_FORCE_BUNDLE=1 claude --cloud "Run the test suite and fix any failures"
```

Bundled repositories must meet these limits:

* The directory must be a git repository with at least one commit
* The bundled repository must be under 100 MB. Larger repositories fall back to bundling only the current branch, then to a single squashed snapshot of the working tree, and fail if the snapshot is still too large
* Untracked files are not included; run `git add` on files you want the cloud session to see
* On macOS, Linux, and WSL, Claude Code refuses the upload when it can't follow a git setting that affects which attribute rules apply to your files, such as `core.attributesFile` set in an included config file. The [refusal message](https://code.claude.com/docs/en/errors.md#the-repository-upload-cant-follow-a-git-setting) names the setting and the fix
* Sessions created from a bundle can push back to a GitHub remote only when your [GitHub connection](#github-authentication-options) has push access to that repository

On macOS, Linux, and WSL, the upload also needs git 2.31 or later and a checkout layout it supports. When a checkout doesn't meet those requirements, Claude Code doesn't start the session. It prints an error that contains `Not uploading this working tree:`, names the cause, and says what to change. These are the common causes:

* **Older git**: the installed git is older than 2.31. Update git, then retry.
* **A checkout layout the upload doesn't support**: you started inside a submodule, in a clone made with `git clone --separate-git-dir`, `--shared`, or `--reference`, in a checkout with `core.worktree` set, or in a repository that keeps its refs in the reftable format. Start from the main checkout of a clone made with a plain `git clone` instead.
* **A linked worktree with a sparse checkout**: `git sparse-checkout` writes settings to the worktree's own `config.worktree` file, which the upload doesn't accept, so a worktree that has those settings isn't uploaded, and neither is one Claude Code created with [`worktree.sparsePaths`](https://code.claude.com/docs/en/settings-reference#worktree-sparsepaths). Start from the repository's main checkout instead.
* **Git configuration kept inside the working tree**: your git configuration includes a file that sits inside the checkout, for example an `include.path` entry that points into the repository. Move that file outside the working tree or remove the include, then retry.

On macOS, Linux, and WSL, a partial clone made with `git clone --filter` uploads as a snapshot of its working tree without history, as long as the clone holds every tracked file locally.

For `claude --cloud`, if the repository is on GitHub, you can avoid the upload and its requirements: push your branch, install the Claude GitHub App on the repository, and start the session again so that it clones from GitHub.

### Send follow-ups from the CLI

Once a cloud session is running, wherever it executes, send it a follow-up message from the `claude` CLI on any machine where you're logged in with `claude auth login`. The CLI authenticates with your Anthropic account credentials and sends no local session state, so the command doesn't need to run from the machine that started the session.

The command posts one message and exits:

```bash theme={null}
claude -p "your message" --cloud <session-id>
```

The CLI queues the message into the session and exits without waiting for a reply. Use it to steer a long-running session, queue the next step while the current one is still finishing, or send follow-ups from a [CI script](https://code.claude.com/docs/en/self-hosted-environments-testing.md#run-the-test-loop). You can also pipe the message on stdin instead of passing it as an argument: `echo "your message" | claude -p --cloud <session-id>`.

For `<session-id>`, pass the bare ID, such as `session_...` or `cse_...`, or the session's `claude.ai/code/<id>` URL, with or without the scheme or query string. To copy the ID, hover over the session in the sidebar at claude.ai/code, open its **⋯** menu, and select **Copy > Session ID**.

> [!NOTE]
>
> `--cloud` requires an Anthropic account. It's not available when Claude Code is configured for Amazon Bedrock, Google Cloud's Agent Platform, or another third-party provider. An [LLM gateway](https://code.claude.com/docs/en/llm-gateway) configured only through `ANTHROPIC_BASE_URL` doesn't count as a third-party provider for this check, but you still need to sign in with `claude auth login`. Your organization's `allow_remote_sessions` policy must also be enabled. See [Cloud sessions are disabled by your organization's policy](https://code.claude.com/docs/en/errors.md#cloud-sessions-are-disabled-by-your-organizations-policy).

#### Output

On success, the command prints the session ID and a link to view the session:

```
Sent to cloud session.
Session ID: session_01HJKLMNOPQRSTUVWXYZ
View: https://claude.ai/code/session_01HJKLMNOPQRSTUVWXYZ?from=cli&m=0
```

Pass `--output-format json` for a machine-readable result: `{ok, session_id, url}` on success, or `{ok: false, session_id, error}` when the send fails, for example when the session is missing or archived. Configuration errors, such as an unsupported provider or a disabled organization policy, print to stderr without JSON. `--output-format stream-json` isn't supported with `--cloud <session-id>`.

If the send fails, see [Errors when sending to a cloud session](#errors-when-sending-to-a-cloud-session).

### Continue a cloud session in your terminal

Pull a cloud session into your terminal using any of these:

* **Using `--teleport`**: from the command line, run `claude --teleport` for an interactive session picker, or `claude --teleport <session-id>` to resume a specific session directly. [`--resume`](https://code.claude.com/docs/en/sessions#resume-a-session) reopens a conversation from this machine's local history and doesn't list cloud sessions.
* **Using `/teleport`**: inside an existing CLI session, run `/teleport` or `/tp` to open the same session picker without restarting Claude Code.
* **From claude.ai/code**: select **Open in > Terminal (copy command)** from the session menu, then paste the command into your terminal.
* **From inside the cloud session**: type `/teleport` and Claude Code replies with the exact `claude --teleport <session-id>` command for that session, ready to run from a checkout of the repository.

When you teleport a session, Claude verifies you're in the correct repository and loads the conversation into your terminal. To get the session's branch too, check the [requirements](#teleport-requirements) and run `claude --teleport`.

> [!NOTE]
>
> If Claude Code has [compacted](https://code.claude.com/docs/en/context-window.md#what-survives-compaction) the cloud session, which it does automatically in a long session, the earlier messages it summarized aren't copied to your terminal. Claude continues from the summary. To read the original messages, scroll up in the cloud session on claude.ai or in the Claude mobile app.

The terminal gets its own copy of the session: new work there stays local and doesn't appear in the cloud session on claude.ai or the Claude mobile app. To keep steering from your phone after teleporting, start [`/remote-control`](https://code.claude.com/docs/en/remote-control) in the local session.

#### Teleport requirements

Check these requirements before you teleport a session.

| Requirement | Details |
| - | - |
| Clean git state | Commit your changes first, or stash them when Teleport prompts you. |
| Correct repository | You must run `--teleport` from a checkout of the same repository, not a fork. If you run it from a checkout of a different repository, Claude Code shows an error that names both the session's repository and your checkout's. If Claude Code can't parse your remote into a hostname, for example an SSH host alias like `git@work:owner/repo.git`, it asks you to confirm, and accepts the checkout when the remote's owner and repository name match the session's repository. |
| Branch available | The branch from the cloud session must have been pushed to the remote. If `claude --teleport` prints `was not checked out`, stop any commands Claude is still running in your checkout, then run the git commands it prints in your own terminal. |
| Same account | You must be authenticated to the same claude.ai account used in the cloud session. |

When teleport fetches the session's branch, the fetch never waits for input in your terminal. If git or ssh would ask for a password, a key passphrase, or confirmation of a new SSH host, the fetch fails, and the checkout then works only if your local clone already has the branch. For the two SSH cases, load your key into `ssh-agent` and run `git fetch` once by hand first to record the host.

#### `--teleport` is unavailable

Teleport requires claude.ai subscription authentication. Find the case that matches yours:

* **You're signed in with an API key or Console account**: run `claude auth login` in your shell, then sign in with claude.ai
* **The error names your provider**: cloud sessions aren't available through third-party providers. See the [error table](#errors-when-sending-to-a-cloud-session)
* **You sign in to claude.ai through an organization**: ask an [Owner](https://code.claude.com/docs/en/server-managed-settings.md#access-control) whether [cloud sessions are turned on](https://code.claude.com/docs/en/errors.md#cloud-sessions-are-disabled-by-your-organizations-policy)

## Work with sessions

Sessions appear in the sidebar at claude.ai/code. From there you can review changes, share with teammates, archive finished work, or delete sessions permanently.

### Permission modes in cloud sessions

Outside [Projects](https://code.claude.com/docs/en/claude-projects.md), you pick a cloud session's [permission mode](https://code.claude.com/docs/en/permission-modes.md) from the [mode dropdown](https://code.claude.com/docs/en/permission-modes.md#switch-permission-modes), both when you create the session and while it runs.

Claude Code resumes a session in the permission mode it was in when you do either of these:

* Reopen a session whose Anthropic-hosted [environment expired](#environment-expired)
* Send a message to a session that a self-hosted runner [released while it was idle](https://code.claude.com/docs/en/self-hosted-environments-reference.md#runner-cli-flags)

### Use a folder on your computer from a cloud session

Connect your computer to a cloud session so Claude can use tools and files that are only on that computer. For example, Claude can run an Xcode build on your Mac, read the result, and keep working in the cloud.

The session runs in the cloud but reaches your computer through Claude Desktop. Keep the app open on your computer, or the cloud session can't access your tools and files.

> [!NOTE]
>
> To run the session itself on your computer and access it from other devices, see [Remote Control](https://code.claude.com/docs/en/remote-control.md).
>
> You can connect a computer on Pro, Max, Ultra, and Team plans, in sessions you start yourself outside a [project](https://code.claude.com/docs/en/claude-projects.md). The requirements depend on your plan:
>
> * **Pro, Max, and Ultra**: [Claude Desktop](https://code.claude.com/docs/en/desktop.md) v5.11492.5 or later on macOS or Linux, or v19.28495.0 or later on x64 Windows. Connecting a Windows computer is rolling out gradually.
> * **Team**: Claude Desktop v19.28495.0 or later on macOS or Linux. An [Owner](https://code.claude.com/docs/en/server-managed-settings.md#access-control) also needs to turn on both the **Remote Control** and **Remote tool calling** toggles at [**Organization settings > Claude Code**](https://claude.ai/admin-settings/claude-code).

#### Set up Claude Desktop

To let cloud sessions connect to your computer, open **Settings > Code** or **Settings > Claude Code** in Claude Desktop, scroll to the **Remote Control** group, and make these changes:

* Set the **Use Remote Control from your phone and other devices** dropdown to **Continue and start new sessions** or **Only start new sessions**.
* Under **Cloud sessions on this computer**, turn on the **Let cloud sessions use this computer** toggle, then select the **Allow** button.
* If the folder you want Claude to work in, such as your Xcode project, isn't in the **Folders** list, select the **Add folder** button.

On Windows, if Claude can't use your computer, look for a line under **Folders** that says why.

#### Connect a session to your computer

Start a new cloud session and send a request such as "Run the Xcode build on my Mac". If Claude asks whether you trust the session's repositories, check the list and confirm. Claude then asks to use a folder on your computer. Before you select the **Allow** button, know what connecting changes:

* **Which files Claude uses**: Claude uses the files in that folder, which are separate from the session's cloud copy of your repository. If the folder is a clone of a GitHub repository the session can push to, ask Claude to push its cloud changes and pull them into the folder.
* **What Claude can reach**: commands start in the folder, but Claude can reach files outside it. In [auto mode](https://code.claude.com/docs/en/permission-modes.md#eliminate-prompts-with-auto-mode) it runs commands and edits files without asking first. On macOS or Linux, it can also run commands without asking in [plan mode](https://code.claude.com/docs/en/permission-modes.md#analyze-before-you-edit-with-plan-mode).
* **How to limit Claude**: add [deny rules](https://code.claude.com/docs/en/permissions.md#manage-permissions) to `~/.claude/settings.json` on your computer. On macOS or Linux, also turn on the [sandbox](https://code.claude.com/docs/en/sandboxing.md) for shell commands. On Windows, commands run without a sandbox.
* **Sharing and sign-in**: you can't share the session, and it opens only on [trusted devices](https://code.claude.com/docs/en/remote-control.md#trusted-devices), so a browser or Desktop app that isn't trusted yet can ask you to sign in again. Both limits stay on the session after you disconnect.

To disconnect your computer on claude.ai or in Desktop, select its label at the top of the session, then the **Disconnect** button.

### Review changes

After Claude pushes its changes to a branch, the **Changes** card in the panel beside the chat shows the lines added and removed, such as `+42 -18`. Click the line counts on the **Changes** card to open the diff view.

* To show the panel when it's hidden, click **Activity panel** or **Show session rail** in the session's title bar.
  * If you don't see either button, open the title bar's **⋯** menu. Select **View options** or **More > View options**, then select **Show session rail**.
* You can also [open **Changes** as a pane](https://code.claude.com/docs/en/desktop.md#arrange-your-workspace).

In the diff view, you can comment on lines and compare against another branch:

* **Comment**: leave inline comments on specific lines, then send the comments to Claude with your next message
* **Compare**: the diff view compares the session's changes against its base branch by default. To compare against any other branch in the repository, select **Compare against** and pick one

Claude Code computes these diffs from raw git blob content, so diff drivers and `textconv` filters configured in the repository don't apply.

These steps are covered elsewhere:

* **The full walkthrough, including PR creation**: see [Review and iterate](https://code.claude.com/docs/en/web-quickstart.md#review-and-iterate)
* **Having Claude monitor the PR for CI failures and review comments automatically**: see [Auto-fix pull requests](#auto-fix-pull-requests)

#### Troubleshoot a missing file in the diff view

A file you expected can be missing from the diff view's file list when it compares against the base branch:

* **No changes pushed yet**: the list has Claude's own edits, but not changes made by commands Claude ran, such as a formatter
* **Changes pushed**: the list has pushed commits, but not changes made after the last push

To add a missing change to the list, ask Claude to commit and push.

### Manage context

Cloud sessions support [built-in commands](https://code.claude.com/docs/en/commands.md) that produce text output. Commands that only run in the terminal interface, such as `/resume`, aren't available. Commands that open a picker or panel in the terminal behave differently in cloud sessions:

* **`/model`, `/effort`, `/color`, and `/rename`**: pass the value as an argument, for example `/model sonnet`, instead of opening the terminal picker or slider. The argument forms follow each command's [availability notes](https://code.claude.com/docs/en/commands.md#all-commands).
* **`/fast`**: toggles [fast mode](https://code.claude.com/docs/en/fast-mode.md#use-fast-mode-in-cloud-sessions) for the session when fast mode is [available on your account](https://code.claude.com/docs/en/fast-mode.md#requirements). Requires Claude Code v2.1.271 or later in the session's environment.
* **`/config`**: in your browser at claude.ai/code, opens **Settings > Code**. To change a setting for a cloud session, set an [environment variable](https://code.claude.com/docs/en/cloud-environments.md#set-environment-variables) on the environment. In a [session that reads your repository's `.claude/settings.json`](https://code.claude.com/docs/en/settings#settings-in-cloud-sessions), you can instead commit the key to that file.

For context management in a cloud session outside a [project's threads](https://code.claude.com/docs/en/claude-projects.md#choose-models-and-let-claude-manage-context):

| Command | Works in cloud sessions | Notes |
| :- | :- | :- |
| `/compact` | Yes | Summarizes the conversation to free up context. Accepts optional focus instructions like `/compact keep the test output` |
| `/context` | Yes | Shows what's currently in the context window |
| `/clear` | Yes | Starts a fresh conversation with empty context in the same cloud session |

On these models, a cloud session can reach the context limit before it compacts:

* Claude Haiku 4.5, Claude Sonnet 4.5, Claude Opus 4.5, and earlier models
* Sonnet 4.6 and Opus 4.6 with [extended context](https://code.claude.com/docs/en/model-config.md#extended-context)

On other models, a cloud session compacts automatically before the conversation fills the [auto-compact window](https://code.claude.com/docs/en/model-config.md#set-the-auto-compact-window). To compact earlier on any model, set a smaller window, such as `150000`, with [`CLAUDE_CODE_AUTO_COMPACT_WINDOW`](https://code.claude.com/docs/en/env-vars) in your [environment variables](https://code.claude.com/docs/en/cloud-environments.md#set-environment-variables).

#### Use subagents

Claude can spawn [subagents](https://code.claude.com/docs/en/sub-agents.md) with the Agent tool to offload research or parallel work into a separate context window, keeping the main conversation lighter. Subagents defined in your repo's `.claude/agents/` directory load automatically. For a project, check [which threads load a repository's subagents](https://code.claude.com/docs/en/claude-projects.md#what-threads-pick-up-from-your-repositories).

### Plugin suggestions in the conversation

A card in the conversation that lists one or more [plugins](https://code.claude.com/docs/en/plugins/overview.md), with an **Add** button, means Claude is suggesting plugins for your task. Claude can make these suggestions without you asking. You don't have to respond, and Claude carries on with the task either way.

#### Add or remove a suggested plugin

Select **Add** on a plugin to turn it on for your claude.ai account, where it stays on after the session ends. To undo, open the added plugin from the card, select **Manage** to reach the plugin's page on claude.ai, and remove the plugin from that page.

#### Turn off plugin suggestions

To stop Claude from suggesting plugins, deny the `SearchPlugins` and `SuggestPluginInstall` tools with [permission rules](https://code.claude.com/docs/en/permissions.md#manage-permissions).

In a [session that reads your repository's `.claude/settings.json`](https://code.claude.com/docs/en/settings#settings-in-cloud-sessions), commit the rules to that file, listing both tool names under `permissions.deny`:

```json theme={null}
{
  "permissions": {
    "deny": ["SearchPlugins", "SuggestPluginInstall"]
  }
}
```

Claude Code ignores permission rules in the repository's `.claude/settings.json`, including these deny rules, when the [managed settings](https://code.claude.com/docs/en/managed-settings.md) that apply to the session set [`allowManagedPermissionRulesOnly`](https://code.claude.com/docs/en/settings-reference#allowmanagedpermissionrulesonly). In that case, put the rules in those managed settings instead. For other setups, such as a session with several repositories or a cloud thread in a project, see which [settings reach a cloud session](https://code.claude.com/docs/en/settings.md#settings-in-cloud-sessions).

### Take back a queued message

If you send a message while Claude is working, the message queues until Claude reads it. To take a queued message back, click the ✕ on it. The text returns to the message box so you can edit it or send something else.

If Claude has already read the message, it stays in the conversation.

### Share sessions

See [Share a cloud or Remote Control session](https://code.claude.com/docs/en/share-sessions.md) for how to share a session by link, what recipients can read, and how to stop sharing.

### Archive sessions

Archive a session to remove it from the sidebar's session list. To archive one, hover over it in the sidebar, open its **⋯** menu, and select **Archive**.

#### Find an archived session

To see your archived sessions, go to the [archived sessions list](https://claude.ai/code/sessions?surface=archived) at claude.ai/code. To put one back in the sidebar's session list, hover over it, open its **⋯** menu, and select **Unarchive**.

### Delete sessions

Deleting a session permanently removes the session and its data. This action can't be undone. Delete a session from the sidebar, from the session menu, or from the archived sessions list:

* **From the sidebar**: hover over the session, open its **⋯** menu, and select **Delete**
* **From the session menu**: open a session, open the **⋯** menu next to the session title, and select **Delete**
* **From Archived**: [find the archived session](#find-an-archived-session), hover over it, open its **⋯** menu, and select **Delete**

You will be asked to confirm before a session is deleted.

## Auto-fix pull requests

Claude can watch a pull request and automatically respond to CI failures and review comments.

> [!NOTE]
>
> Auto-fix requires the Claude GitHub App to be installed on your repository. If you haven't already, install it from the [GitHub App page](https://github.com/apps/claude).

There are a few ways to turn on auto-fix depending on where the PR came from and what device you're using:

* **PRs created in a cloud session**: open the session at claude.ai/code and find the pull request in the [**Changes** card](#review-changes). Open the **⋯** menu next to the pull request's title and turn on **Auto-fix**
* **From your terminal**: run [`/autofix-pr`](https://code.claude.com/docs/en/commands) while on the PR's branch. Claude Code detects the open PR with `gh`, spawns a cloud session, and turns on auto-fix in one step
* **From the mobile app**: tell Claude to auto-fix the PR, for example "watch this PR and fix any CI failures or review comments"
* **Any existing PR**: paste the PR URL into a session and tell Claude to auto-fix it

To stop monitoring, turn off **Auto-fix** in the pull request's **⋯** menu in the session's [**Changes** card](#review-changes), or tell Claude to stop watching the PR.

In a repository where PR Steward works on your pull requests, the **Auto-fix** toggle is unavailable. A request to auto-fix a pull request that PR Steward is watching fails. See [Auto-fix is unavailable](https://code.claude.com/docs/en/pr-steward-troubleshooting.md#auto-fix-is-unavailable).

### How Claude responds to PR activity

When auto-fix is active, Claude receives GitHub events for the PR including new review comments and CI check failures. For each event, Claude investigates and decides how to proceed:

* **Clear fixes**: if Claude is confident in a fix and it doesn't conflict with earlier instructions, Claude makes the change, pushes it, and explains what was done in the session
* **Ambiguous requests**: if a reviewer's comment could be interpreted multiple ways or involves something architecturally significant, Claude asks you before acting
* **Duplicate or no-action events**: if an event is a duplicate or requires no change, Claude notes it in the session and moves on

GitHub does not emit a webhook when the base branch advances and creates a merge conflict, so auto-fix can't react to conflicts on its own. To resolve a conflict, open the session and ask Claude to rebase.

Claude may reply to review comment threads on GitHub as part of resolving them. These replies are posted using your GitHub account, so they appear under your username, but each reply is labeled as coming from Claude Code so reviewers know it was written by the agent and not by you directly.

> [!WARNING]
>
> If your repository uses comment-triggered automation such as Atlantis, Terraform Cloud, or custom GitHub Actions that run on `issue_comment` events, be aware that Claude can reply on your behalf, which can trigger those workflows. Review your repository's automation before enabling auto-fix, and consider disabling auto-fix for repositories where a PR comment can deploy infrastructure or run privileged operations.

## Find high-value work with `/big-bets`

To find the work that could make or save you the most money, run `/big-bets` at the Claude Code prompt or in a [new cloud session](https://claude.ai/code). The command starts a cloud session in [auto mode](https://code.claude.com/docs/en/permission-modes.md#eliminate-prompts-with-auto-mode) whichever permission mode you're in, so auto mode must be available to you.

`/big-bets` is in public beta on [some plans](https://code.claude.com/docs/en/feature-availability.md#availability-by-subscription-plan). It's rolling out gradually, starting with Max, Ultra, and Team, so check whether your `/` menu lists it. It's unavailable in organizations with the [HIPAA configuration](https://code.claude.com/docs/en/hipaa-setup.md#what-developers-see-in-cloud-sessions).

To focus the search, add an area or idea:

```text theme={null}
/big-bets cut our cloud bill
```

The dialog that opens tells you if the run uploads your repository. After you confirm the run, Claude works in a cloud session for about an hour and publishes the results as an [artifact](https:

[The verbatim page text stops here, 39933 of 53466 characters in; re-fetching this URL returns the same split. What follows is a model-extracted summary, for your request, of the remaining 13533 characters.]
The provided page content doesn't answer any of the three questions. None of the included sections covers sharing, visibility options, or viewer sign-in.

1. **How is a cloud session shared on claude.ai/code?** Not covered.
2. **What visibility/sharing options exist for Pro and Max plans?** Not covered.
3. **Must a viewer be signed in to view a shared session?** Not covered.

The closest text is in the "Remote Control session expired or access denied" troubleshooting section: "Confirm you are signed in to the same account that owns the session." That describes the owner reconnecting to their own session, not how viewers access a shared one.

**Not read:** The page starts mid-sentence inside a link (`//code.claude.com/docs/en/artifacts.md`), so any introductory section that might cover sharing is missing. I read everything after that fragment: Security and isolation, Troubleshooting, Limitations, and Related resources. The page also links to other pages, such as cloud environments and data usage, but I didn't have their contents.
</fetched-web-content>
````

---

### 11. Tool result

*2026-12-26 23:38:18 IST · saved record 21*

Tool: **WebFetch** · call `[TOOL CALL 1101]`

<!-- copy line=21 part=0.0 field="result" bytes=42809 fenced=1 -->
````text
Fetched https://code.claude.com/docs/en/remote-control (HTTP 200 OK, text/markdown, 72138 characters, truncated to the first 39941, then a model-extracted summary of the rest).
<fetched-web-content>
---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://code.claude.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

> ## Documentation Index
> Fetch the complete documentation index at: https://code.claude.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Continue local sessions from any device with Remote Control

> Continue a local Claude Code session from your phone, tablet, or any browser using Remote Control. Works with claude.ai/code and the Claude mobile app.

Remote Control connects [claude.ai/code](https://claude.ai/code) or the Claude app for [iOS](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684) and [Android](https://play.google.com/store/apps/details?id=com.anthropic.claude) to a Claude Code session running on your machine. Start a task at your desk, then pick it up from your phone on the couch or a browser on another computer.

When you start a Remote Control session on your machine, Claude keeps running locally the entire time, so your code execution and filesystem access stay on your machine. With Remote Control you can:

* **Use your full local environment remotely**: your filesystem, [MCP servers](https://code.claude.com/docs/en/mcp.md), tools, and project configuration all stay available. At claude.ai/code, typing `@` autocompletes file paths from your local project.
* **Work from both surfaces at once**: the conversation and the progress of [subagents](https://code.claude.com/docs/en/sub-agents.md) and [dynamic workflows](https://code.claude.com/docs/en/workflows.md) stay in sync across all connected devices, so you can send messages from your terminal, browser, and phone interchangeably.
* **Send images and files from your phone or browser**: attach a photo or file in the Claude app or at claude.ai/code, with or without a caption. Claude sees attached photos directly as part of your message. Claude Code downloads other files to your machine and passes them to Claude as `@` file references.
* **Survive interruptions**: if your laptop sleeps or your network drops, Claude Code reconnects automatically when your machine comes back online, except in the cases under [Limitations](#limitations).

Unlike [cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web.md), which run on cloud infrastructure, Remote Control sessions run directly on your machine and interact with your local filesystem. The web and mobile interfaces are a window into that local session, so your computer has to stay on and the `claude` process has to keep running.

> [!NOTE]
>
> Remote Control is a Claude Code feature. For conversations in other Claude products, see the [Claude Help Center](https://support.claude.com).

## Requirements

Before using Remote Control, confirm that your environment meets these conditions:

* **Subscription**: available on Pro, Max, Ultra, Team, and Enterprise plans. API keys are not supported. On Team and Enterprise, an Owner must first enable the Remote Control toggle in [Claude Code admin settings](https://claude.ai/admin-settings/claude-code).
* **Custom roles**: if your Enterprise organization manages your access with [custom roles](https://support.claude.com/en/articles/13930452), your roles must give you both the cloud sessions permission and the **Claude Code remote control** permission. If either is missing, `/remote-control` shows [`Remote Control is disabled by your organization's policy`](#remote-control-is-disabled-by-your-organizations-policy). Ask an Owner to check your roles and add what's missing at [**Organization settings > Roles**](https://claude.ai/admin-settings/roles).
* **Authentication**: run `claude` and use `/login` to sign in through claude.ai if you haven't already. Without an eligible login, `claude remote-control` exits with an error, while `claude --remote-control` starts an interactive session with Remote Control off.
* **API endpoint**: not available in any of these configurations:
  * You use Amazon Bedrock, Google Cloud's Agent Platform, or Microsoft Foundry.
  * You point [`ANTHROPIC_BASE_URL`](https://code.claude.com/docs/en/env-vars) at a host other than `api.anthropic.com`, such as an [LLM gateway](https://code.claude.com/docs/en/llm-gateway) or proxy. Unset the variable to use Remote Control.
  * You sign in through an enterprise [Claude apps gateway](https://code.claude.com/docs/en/claude-apps-gateway).
* **Feature-flag evaluation**: if you set an [environment variable that turns off feature-flag evaluation](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching), whether Remote Control is available depends on which one:
  * If you set `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` or [`CLAUDE_CODE_DISABLE_FEATURE_FLAGS`](https://code.claude.com/docs/en/env-vars#variables), Remote Control is unavailable. Unset the variable wherever it's set, in your shell environment or in the `env` block of a [`settings.json` file](https://code.claude.com/docs/en/settings-reference#all-settings), to use Remote Control.
  * If you set only `DISABLE_TELEMETRY` or `DO_NOT_TRACK`, Remote Control stays available unless your organization requires [Trusted Devices](#trusted-devices). If it does, unset the variable to use Remote Control. Using Remote Control with either variable set requires Claude Code v2.1.283 or later, or v2.1.304 or later in the Claude Desktop app.
* **Workspace trust**: in a directory you haven't trusted yet, `claude remote-control` prints what trusting it turns on and asks `Trust <directory>? [y/N]` before it starts. Answering `y` saves the choice, except in your home directory. When its standard input or output isn't a terminal, the command can't ask and exits with a [`Workspace not trusted`](https://code.claude.com/docs/en/errors#workspace-not-trusted-when-starting-remote-control) error.

## Start a Remote Control session

You can start a Remote Control session from the CLI, the [Claude Desktop app](https://code.claude.com/docs/en/desktop.md), or the VS Code extension. The CLI offers three invocation modes; the Desktop app and VS Code use the `/remote-control` command.

> [tab] Server mode
>
> In your project directory, run:
>
> ```bash theme={null}
> claude remote-control
> ```
>
> `claude rc` is an alias for this command.
>
> Until you accept Remote Control's one-time confirmation, `claude remote-control` explains what it does and asks `Enable Remote Control? (y/n)` before starting the server. Answer `y` to accept and start the server. If you decline, Claude Code exits without starting the server and asks again the next time you run the command.
>
> The process stays running in your terminal in server mode, waiting for remote connections. It displays a URL you can use to [connect from another device](#connect-from-another-device), and you can press spacebar to show a QR code for quick access from your phone. While a remote session is active, the terminal shows connection status and tool activity.
>
> Pass any of these flags after `remote-control`:
>
> | Flag | Description |
> | - | - |
> | `--name "My Project"` | Set a custom session title visible in the session list at claude.ai/code. |
> | `--remote-control-session-name-prefix <prefix>` | Prefix for auto-generated session names when no explicit name is set. Defaults to your machine's hostname, producing names like `myhost-graceful-unicorn`. Set `CLAUDE_REMOTE_CONTROL_SESSION_NAME_PREFIX` for the same effect. |
> | `-c`, `--continue` | Bring back the session that the last server in this directory started with, instead of creating a new one. See [Resume sessions after stopping the server](#resume-sessions-after-stopping-the-server). Can't be combined with `--session-id`, `--spawn`, `--capacity`, or `--create-session-in-dir`. Requires Claude Code v2.1.200 or later. |
> | `--session-id <id>` | Bring back one session by its ID. See [Resume sessions after stopping the server](#resume-sessions-after-stopping-the-server). Can't be combined with `--continue`, `--spawn`, `--capacity`, or `--create-session-in-dir`. Requires Claude Code v2.1.200 or later. |
> | `--spawn <mode>` | How the server creates sessions. • `same-dir` (default when no mode is saved): sessions share one copy of your files, so their edits can conflict. • `worktree`: each on-demand session gets its own [git worktree](https://code.claude.com/docs/en/worktrees.md). Requires a git repository or a [`WorktreeCreate` hook](https://code.claude.com/docs/en/hooks#worktreecreate). • `session`: single-session mode. Serves exactly one session and rejects additional connections. Set at startup only. To save a default, see [Set the default spawn mode](#set-the-default-spawn-mode-for-a-project). |
> | `--capacity <N>` | Maximum number of concurrent sessions. Default is 32. Cannot be used with `--spawn=session`. |
> | `--[no-]create-session-in-dir` | Pre-create one session in the current directory when the server starts, so you have somewhere to type immediately. In `worktree` mode this session stays in the current directory while on-demand sessions get isolated worktrees. On by default. If you pass `--no-create-session-in-dir` to start with none, Claude Code archives the server's sessions when you stop it, so there's nothing to [resume](#resume-sessions-after-stopping-the-server). |
> | `--permission-mode <mode>` | Set the starting [permission mode](https://code.claude.com/docs/en/permission-modes.md), such as `acceptEdits`. Accepts `manual` as an alias for `default`; an unrecognized mode stops the server at startup and lists the valid modes. To set a project thread's permission mode, see [Run a thread on your own computer](https://code.claude.com/docs/en/claude-projects.md#run-a-thread-on-your-own-computer). |
> | `--settings <file>` | Apply a JSON settings file to the server's sessions, at the same [precedence](https://code.claude.com/docs/en/settings.md#settings-precedence) as `claude --settings`. Give a file path, not a JSON string. Requires Claude Code v2.1.321 or later. |
> | `--chrome` / `--no-chrome` | Turn [Chrome integration](https://code.claude.com/docs/en/chrome.md) on or off in the sessions the server creates, so Claude can use Chrome on your machine while you work from another device. Without either flag, the session the server pre-creates and any session you start yourself from claude.ai/code or the Claude app begin with Chrome off, even if you [enabled Chrome by default](https://code.claude.com/docs/en/chrome.md#enable-chrome-by-default). A session the server starts for one of your [project](https://code.claude.com/docs/en/claude-projects.md) threads follows that setting instead, except in `bypassPermissions` mode. Requires Claude Code v2.1.273 or later. |
> | `-d`, `--debug[=<filter>]` | Turn on debug logging for the server, optionally filtered by category. Pass a filter only in the `=` form, such as `--debug=api,hooks`. Requires Claude Code v2.1.282 or later. |
> | `--debug-file <path>` | Write debug logs to the given file. |
> | `--verbose` | Show detailed connection and session logs. |
> | `--sandbox`, `--no-sandbox` | Removed in v2.1.300. If you pass either flag, the server [exits with an error](https://code.claude.com/docs/en/errors.md#sandbox-is-not-supported-by-claude-remote-control) instead of starting. |
>
> If you pass a global `claude` flag before `remote-control`, or a wrapper script adds one, Claude Code doesn't carry the flag over to the sessions the server creates. The server still starts with some flags, such as `--verbose` or `--model`. With any other flag, the server [doesn't start](https://code.claude.com/docs/en/errors.md#not-carried-over-to-the-sessions-remote-control-starts). To pass a settings file, put `--settings` after `remote-control`.
>
> To sandbox the sessions the server starts, turn on [sandboxing](https://code.claude.com/docs/en/sandboxing.md) in a settings file.
>
> To print the `remote-control` flags in your terminal, run `claude remote-control --help`. Before v2.1.302, without an eligible sign-in the command returned one of the errors under [Troubleshooting](#troubleshooting) instead.

> [tab] Interactive session
>
> To start a normal interactive Claude Code session with Remote Control enabled, use the `--remote-control` flag (or `--rc`):
>
> ```bash theme={null}
> claude --remote-control
> ```
>
> Optionally pass a name for the session:
>
> ```bash theme={null}
> claude --remote-control "My Project"
> ```
>
> You can type messages locally while the session is also available remotely.

> [tab] From an existing session
>
> If you're already in a Claude Code session and want to continue it remotely, use the `/remote-control` (or `/rc`) command:
>
> ```text theme={null}
> /remote-control
> ```
>
> Pass a name as an argument to set a custom session title:
>
> ```text theme={null}
> /remote-control My Project
> ```
>
> This starts a Remote Control session that carries over your current conversation history.
>
> Until you accept Remote Control's one-time confirmation, a dialog appears before `/remote-control` connects. Select **Enable Remote Control** to accept and connect. If you select **Never mind** or press Esc, Claude Code doesn't connect and asks again the next time you run `/remote-control`.
>
> The `--verbose` flag is not available with this command.

> [tab] VS Code
>
> In the [Claude Code VS Code extension](https://code.claude.com/docs/en/vs-code.md), type `/remote-control` or `/rc` in the prompt box.
>
> ```text theme={null}
> /remote-control
> ```
>
> While Remote Control is on, Claude Code shows a **Remote Control** indicator in the prompt box footer. Once the session connects, click the indicator to go directly to the session, or find it in the session list at [claude.ai/code](https://claude.ai/code). Claude Code also posts the session URL in the conversation. To disconnect, run `/remote-control` again.
>
> Unlike the CLI, the VS Code command does not accept a name argument or display a QR code. The session title is derived from your conversation history or first prompt.

> [tab] Desktop app
>
> In a local session in the [Claude Desktop app's](https://code.claude.com/docs/en/desktop.md) Code tab, type `/remote-control` or `/rc` in the prompt box.
>
> ```text theme={null}
> /remote-control
> ```
>
> Once the session connects, find it in the session list at [claude.ai/code](https://claude.ai/code). To disconnect, run `/remote-control` again.
>
> To turn Remote Control on for every session by default instead, see [Enable Remote Control for all sessions](#enable-remote-control-for-all-sessions).

### Check connection status

While Remote Control is connected, an interactive terminal session shows an `/rc` indicator that links to the session on claude.ai. Look for it in the footer. In [fullscreen rendering](https://code.claude.com/docs/en/fullscreen.md), scroll to the top of the conversation to find it. The indicator is hidden when the terminal is too narrow to fit it.

To see the session URL and a QR code for [connecting from another device](#connect-from-another-device), run `/remote-control` again to open the status panel. The panel also lets you disconnect Remote Control while your local session keeps running.

If the connection fails in an interactive session, the indicator changes to show the failure, and Claude Code shows the reason in a notification and adds it to the conversation. Run `/remote-control` to reconnect, unless the reason says the session changed somewhere else:

* **Another connection took over this session**: another device or Claude Code session has it now. Run `/remote-control` only if you want to take it back.
* **This session was ended or archived from another device or app**: run `/remote-control` only if you want the session back. Claude Code reopens an archived session.
* **The server no longer reports this session**: it may have been deleted from another device or app.

If `/remote-control` opens a dialog that says `Remote Control isn't connected.`, follow the step the dialog gives, such as running `/login` or selecting **Continue** and trying again.

### Start a new session from your phone or browser

To start a session on your computer from your phone or browser, first make a folder on that computer available:

* **Desktop app**: set the [Remote Control dropdown](https://code.claude.com/docs/en/desktop.md#choose-what-remote-control-does) to **Continue and start new sessions** or **Only start new sessions**. If you don't see the dropdown, use the terminal. If your folder isn't in the **Folders** list in Desktop's settings and you [trust it](https://code.claude.com/docs/en/permissions.md#project-allow-rules-and-workspace-trust), add the folder to the list. When you add a folder, Desktop marks it as trusted. Leave the app open.
* **Terminal**: run `claude remote-control` in the folder and leave it running.

With the computer awake, pick the folder on your other device and send your first message:

* **At [claude.ai/code](https://claude.ai/code)**: open the [environment selector](https://code.claude.com/docs/en/cloud-environments.md#configure-your-environment) and select your computer or folder under **Remote Control**, or your computer under **Other machines**. If you selected a computer, click the folder shown beside the selector to choose a different folder.
* **In the Claude app**: open the **Code** tab, tap your computer in the **Devices** list, and choose the folder.

### Connect from another device

Once a Remote Control session is active, you have a few ways to connect from another device:

* **Open the URL Claude Code displays** in any browser to go to [claude.ai/code](https://claude.ai/code).
* **Scan the QR code** shown alongside the URL to open it in the Claude app. With `claude remote-control`, press spacebar to toggle the QR code display.
* **Open [claude.ai/code](https://claude.ai/code) or the Claude app** and find the session by name in the session list. In the Claude mobile app, open the [Code tab](https://code.claude.com/docs/en/mobile.md#get-the-app) to reach the session list.

When you connect, the device shows any subagents and workflows the session already has running in the background. Stop one of them from the device, and Claude Code stops that task on your machine.

The remote session title is chosen in this order:

1. The name you passed to `--name`, `--remote-control`, or `/remote-control`
2. The title you set with `/rename`
3. The last meaningful message in existing conversation history
4. An auto-generated name like `myhost-graceful-unicorn`, where `myhost` is your machine's hostname or the prefix you set with `--remote-control-session-name-prefix`

If you didn't set an explicit name, Claude Code updates the title to reflect your prompt once you send one. When you rename a session from claude.ai or the Claude app, Claude Code also updates the local title shown in `claude --resume`.

If you don't have the Claude app yet, run `/mobile` inside Claude Code to show a QR code for [claude.ai/mobile](https://claude.ai/mobile), which opens the right app store for your phone.

### What connected devices see

A connected device shows the conversation in your terminal as it happens. These cases go beyond ordinary messages:

* **Compaction and `/clear`**: while Claude Code [compacts the conversation](https://code.claude.com/docs/en/context-window.md#what-survives-compaction), connected devices show the progress and then where the conversation was compacted. When you run `/clear`, the conversation resets on connected devices too.
* **Disconnecting after `/resume` or `/teleport`**: if the connected session has a [share link](https://code.claude.com/docs/en/share-sessions.md), or Claude Code can't check for one, Remote Control disconnects when either command opens another conversation. People with the link would otherwise see that conversation. To connect the new conversation, run `/remote-control` in your terminal. The share link check requires Claude Code v2.1.324 or later.
* **Switching conversations with `/resume`**: the connected device doesn't receive the switched-to conversation's title or earlier history, but new messages in both directions go to and from whichever conversation is open in your terminal. To work on the original conversation from the device again, run `/resume` in your terminal and switch back to it.
* **Pulling a session with `/teleport`**: when you pull a [cloud session](https://code.claude.com/docs/en/claude-code-on-the-web.md#from-cloud-to-terminal) into your terminal with `/teleport`, the connected device doesn't receive the pulled conversation's earlier history. New messages in both directions go to and from the pulled conversation, which is now the one open in your terminal.
* **Messages from your other sessions**: with [cross-session messaging](https://code.claude.com/docs/en/cross-session-messaging.md), the same connection carries messages between your own sessions on different machines.
* **Diff of your changes**: when the session's directory is in a git repository, a connected device's diff pane shows your changes. On a branch that split from the repository's default branch and has commits ahead of it, the pane shows the changes since the split, including your uncommitted edits. On the default branch itself, or on a branch that isn't ahead of it, the pane shows only your uncommitted changes.
* **Model**: when you pick a [model](https://code.claude.com/docs/en/model-config.md) from a connected device, Claude Code runs the session on that model. Requires Claude Code v2.1.238 or later. A model you pick from the device's model control applies to the current session only. When you send `/model <name>` from the device to an interactive session, Claude Code also sets your default for new sessions.
* **Effort level**: when you set the [effort level](https://code.claude.com/docs/en/model-config.md#adjust-effort-level) from a connected device, with `/effort` or the device's effort control, Claude Code applies it to the session on your machine. If you pinned a level with `CLAUDE_CODE_EFFORT_LEVEL`, the session keeps that level. Picking a level from the effort control requires Claude Code v2.1.234 or later on your machine.
* **Reconnecting after a connection failure**: run `/remote-control` to reconnect. If compaction rewrote the conversation or you switched conversations with `/resume` in the meantime, Claude Code archives the server session it was using. You can still find that session among your [archived sessions](https://code.claude.com/docs/en/claude-code-on-the-web.md#find-an-archived-session) at claude.ai/code.

### Fork a session from your browser

To try a different direction without interrupting a session, open it at [claude.ai/code](https://claude.ai/code) and select **Fork** in the session's menu, or fork from an earlier message in the transcript. The fork opens as a new session in your session list and continues the conversation from that point while the original keeps running. Forking requires Claude Code v2.1.277 or later on your machine.

A `claude remote-control` server started with `--spawn session` has room only for its one session, so it can't run a fork.

Claude Code declines the fork in cases such as these:

* The session is busy. Fork when it's idle.
* The session is hosted by the VS Code extension or another app built on the [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview.md).

### Enable Remote Control for all sessions

To auto-connect every interactive session to Remote Control, run `/config` inside Claude Code and set the **Enable Remote Control for all sessions** option to one of three values:

* **`on`**: connect automatically when an interactive session starts.
* **`off`**: turn auto-connect off in your user settings.
* **`default`**: clear your choice and follow your organization's admin default if one is set, otherwise Claude Code's own default. When the default that applies to you is on, Claude Code asks you in a terminal session before it turns auto-connect on. If you set `DISABLE_TELEMETRY` or `DO_NOT_TRACK`, see [Auto-connect with `DISABLE_TELEMETRY` or `DO_NOT_TRACK` set](#auto-connect-with-disable-telemetry-or-do-not-track).

The VS Code extension and the Desktop app also have an auto-connect setting:

* **VS Code extension**: **Enable Remote Control for all sessions** in the [command menu's](https://code.claude.com/docs/en/vs-code-settings.md#command-menu) Settings section.
* **Desktop app**: see [Control which sessions appear on your other devices](https://code.claude.com/docs/en/desktop.md#control-which-sessions-appear-on-your-other-devices).

To turn auto-connect on from settings instead, set [`remoteControlAtStartup`](https://code.claude.com/docs/en/settings-reference#remotecontrolatstartup) to `true`. For terminal sessions, the result depends on where you set the key:

* **User settings** (`~/.claude/settings.json`): auto-connect turns on unless a [higher-precedence source](https://code.claude.com/docs/en/settings.md#settings-precedence) sets `false`.
* **[MDM policy or managed settings file that Claude Code applies](https://code.claude.com/docs/en/managed-settings.md#how-claude-code-combines-managed-sources)**: auto-connect turns on, even for developers who chose `off`.
* **[Server-managed settings](https://code.claude.com/docs/en/server-managed-settings.md)**: if an administrator sets `true` only in these settings, developers who chose `off` keep auto-connect off. Before it turns auto-connect on, Claude Code asks developers who haven't chosen `on` or `off`. Requires Claude Code v2.1.339 or later.
* **Project or local settings** (`.claude/settings.json`, `.claude/settings.local.json`): Claude Code ignores a `true`, so you can't use a checked-in file to turn on Remote Control for everyone who opens the repository. It honors a `false` and turns auto-connect off for that repository, even over a managed `true`.

Auto-connect signs in with your own claude.ai account, so a session it starts appears only in your own account's Claude apps and grants no one else access.

#### Auto-connect with `DISABLE_TELEMETRY` or `DO_NOT_TRACK` set

With only `DISABLE_TELEMETRY` or `DO_NOT_TRACK` set, your sessions don't auto-connect through your organization's admin default or Claude Code's own default. If something else makes Remote Control unavailable for you, such as [`CLAUDE_CODE_DISABLE_FEATURE_FLAGS`](https://code.claude.com/docs/en/env-vars#variables) or an LLM gateway, start with [Requirements](#requirements) instead.

Before you turn auto-connect on with only `DISABLE_TELEMETRY` or `DO_NOT_TRACK` set, confirm that your Claude Code version meets the [requirement for these variables](#requirements). Then check whether your organization requires [Trusted Devices](#trusted-devices):

* **Not required**: turn on **Enable Remote Control for all sessions** in `/config`.
* **Required**: Remote Control isn't available while `DISABLE_TELEMETRY` or `DO_NOT_TRACK` is set. Unset whichever of the two variables you set. If your sessions still don't auto-connect, turn on **Enable Remote Control for all sessions** in `/config`.

### Resume sessions after stopping the server

When you stop `claude remote-control` with Ctrl+C, the sessions it was serving stop responding from your phone or browser. As long as you weren't running another `claude remote-control` in the same directory and didn't start this one with `--no-create-session-in-dir`, Claude Code doesn't archive them. To bring them back, run one of these commands in the same directory:

* **`claude remote-control`**: brings back every session the server was serving.
* **`claude remote-control --continue`**: brings back only the session the server started with, and exits when that session ends. If this directory has no record, Claude Code uses the newest one from this repository's other git worktrees.
* **`claude remote-control --session-id <id>`**: brings back only the session whose ID you pass, and exits when that session ends. The ID is the part of the session's URL at claude.ai/code between `/code/` and any `?`.

These commands work for about four hours after the server stopped. After that, run `claude remote-control` to start a new session. If you archived a session in the meantime, `--continue` and `--session-id` unarchive it on Claude Code v2.1.228 or later.

To bring back a session you left connected with `claude --remote-control` or `/remote-control`, resume the conversation where you started it:

* **Desktop app or VS Code**: if Remote Control is off after you resume, run `/remote-control` to reattach the conversation to its existing claude.ai session.
* **Terminal**: run `claude --continue` or `claude --resume`. For the permission mode that the resumed conversation starts in, see [permission mode on resume](https://code.claude.com/docs/en/sessions.md#permission-mode-on-resume). If Remote Control doesn't reconnect, see [Couldn't reconnect to your Remote Control session](#couldnt-reconnect-to-your-remote-control-session).

If you resume the conversation in a second terminal while the first still has Remote Control on, you see a `Remote Control not started here` notice. Run `/remote-control` in the second terminal to move Remote Control to it.

### Set the default spawn mode for a project

If `claude remote-control` prints a `Spawn mode` line with `saved for this folder` at startup, the server is starting in a spawn mode saved earlier for this project.

The saved mode comes from a choice you made in your own terminal. If `claude remote-control` asked `Spawn mode for this project:` there, Claude Code kept what you answered: `1` for `same-dir` or `2` for `worktree`. If you pressed `w` while it ran, Claude Code kept the mode you switched to, even on a run you started with `--spawn same-dir` or `--spawn worktree`.

* While the server runs in `same-dir` or `worktree` mode, press `w` in the server's terminal to switch to the other one. Switching requires a git repository or a `WorktreeCreate` hook.
* To use a different mode for one run, pass `--spawn <mode>`.

## Connection and security

Your local Claude Code session makes outbound HTTPS requests only and never opens inbound ports on your machine. When you start Remote Control, it registers with the Anthropic API and polls for work. When you connect from another device, the server routes messages between the web or mobile client and your local session over a streaming connection.

All traffic travels through the Anthropic API over TLS, the same transport security as any Claude Code session. The connection uses multiple short-lived credentials, each scoped to a single purpose and expiring independently.

While Remote Control is connected, the session transcript, including your messages, Claude's responses, and tool activity, is stored on Anthropic servers. The stored transcript keeps the conversation in sync across your devices and lets the session reconnect after a network drop. Execution and filesystem access stay on your machine, and stored transcripts are retained under the [Data usage](https://code.claude.com/docs/en/data-usage.md) policy.

### Remote Control availability

Organizations with [Zero Data Retention](https://code.claude.com/docs/en/zero-data-retention.md) enabled can't enable Remote Control. Organizations with the [HIPAA configuration](https://code.claude.com/docs/en/hipaa-setup.md) applied can enable it once they have the [unified HIPAA configuration](https://code.claude.com/docs/en/hipaa-setup.md#cloud-sessions-and-remote-control-under-the-hipaa-configuration). To turn Remote Control off, use the [`disableRemoteControl`](https://code.claude.com/docs/en/settings-reference#disableremotecontrol) setting.

## Trusted Devices

> [!NOTE]
>
> Trusted Devices is available on Pro, Max, Ultra, Team, and Enterprise plans and is off by default. On Team and Enterprise plans, an Owner turns it on for the organization. On Pro, Max, and Ultra plans, you turn on **Require trusted devices** yourself in your settings, on the Cowork or Account page.

Trusted Devices requires a verified device before you can view or steer Remote Control sessions from claude.ai, the Claude mobile apps, or Claude Desktop. The requirement applies to each member of your organization, or you alone on a Pro, Max, or Ultra plan.

When the setting is on, interacting with a Remote Control session requires both of the following:

* **An enrolled device**: each browser, phone, or desktop app a member uses for Remote Control enrolls its own credential.
* **A recent sign-in**: the member's sign-in must be no more than 18 hours old, unless claude.ai accepts a [device-bound sign-in](#device-bound-sign-ins). To refresh their sign-in, members can sign in again or confirm presence with Face ID, Touch ID, Windows Hello, or a passkey. To confirm in a browser or the desktop app, they need a [passkey on their account](https://claude.ai/settings/account#passkey) that works on that device.

Biometric checks run on the device through the operating system or browser, the same mechanism as passkey sign-in. Anthropic never receives or stores fingerprints, face data, or any other biometric information. Only the device's public key and basic metadata such as display name, platform, and enrollment time are stored.

The setting applies to Remote Control in Claude Code and to Computer access in [Cowork](https://claude.com/docs/cowork/overview). This page covers the Claude Code side. Regular Claude chat, Claude Code in the terminal, and API usage are unaffected.

### Enable Trusted Devices for a Team or Enterprise organization

An Owner can require trusted devices for every member of a Team or Enterprise organization with the **Require trusted devices** toggle. Before you turn it on, tell members how it affects their Remote Control sessions:

* **New sessions**: members need an [enrolled browser, phone, or desktop app](#what-members-see) to connect to a session that starts after the toggle is on.
* **Running sessions**: sessions that were already running aren't fully protected, and they can disconnect from Remote Control. Members who see the `Trusted devices now required` message [start a new Remote Control session](#trusted-devices-now-required).

After you tell members, go to [**Organization settings > Capabilities > Remote sessions**](https://claude.ai/admin-settings/capabilities) and turn on the **Require trusted devices** toggle.

### What members see

If claude.ai accepts a browser's [device-bound sign-in](#device-bound-sign-ins), the member might not be prompted in that browser.

* **First use on each device**: the member might be prompted to sign in again through your normal flow, including SSO if configured. That sign-in enrolls the device.
* **Day to day**: members with an enrolled device and a recent sign-in see no verification prompts. When the sign-in ages past 18 hours, the next Remote Control interaction shows a single Face ID, Touch ID, Windows Hello, or passkey prompt. In a browser or the desktop app, members without a passkey that works there sign in again instead. On a phone, members without biometrics also sign in again.
* **No platform authenticator**: in Claude Desktop, members without Face ID, Touch ID, or Windows Hello sign in again when prompted. In a browser, they can sign in again or use a hardware security key they already [added as a passkey](https://claude.ai/settings/account#passkey).
* **Enrollment without asking**: Claude Desktop and the mobile apps can enroll the device when the member signs in. A browser can enroll when the member opens a Remote Control session within minutes of signing in.
* **Enrollment email**: when a device enrolls, the member gets an email with the subject `Security alert: new trusted device added to your Claude account`. If the sign-in wasn't theirs, they should [revoke the device](#revoke-a-lost-or-stolen-device). Some browsers with a [device-bound sign-in](#device-bound-sign-ins) don't trigger the email.
* **In the terminal**: the machine running Claude Code receives its own credential automatically when the developer signs in to the CLI.

### Device-bound sign-ins

Some browsers, such as Chrome, can tie a sign-in to a key stored on the computer, using Device Bound Session Credentials (DBSC). If claude.ai accepts that key for Trusted Devices, the member might not be prompted to sign in or enroll while the browser keeps proving it has the key:

* **Recent sign-in**: the member can keep working past 18 hours without confirming presence. The key doesn't show who is using the computer.
* **Enrollment**: the browser can enroll in the background for that sign-in. A browser enrolled this way might not appear in the member's [**Trusted devices** list](#manage-enrolled-devices) or trigger an enrollment email.

To end access for a browser enrolled in the background, the member logs it out from the **Where you're logged in** list in [account settings](https://claude.ai/settings/account).

### Manage enrolled devices

Members can review and revoke their own devices from account settings.

Open [claude.ai/settings/account](https://claude.ai/settings/account#trusted-devices) and find the **Trusted devices** section to see enrolled devices with their name, platform, and enrollment date. Removing a device revokes its credential immediately, and the device can re-enroll later. Credentials also expire on their own if not renewed, so an unused device drops off the trusted list automatically.

#### Revoke a lost or stolen device

For a lost or stolen device, the member selects **Log out of all devices** in [account settings](https://claude.ai/settings/account). They then sign in again and remove the device from the **Trusted devices** section if it's still listed.

If the member cannot sign in, an admin can use **Sign out everywhere** in the admin console to revoke every session and enrolled device for that member. The member then re-enrolls the devices they still have.

## Remote Control vs cloud sessions

Remote Control and [cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web.md) both use the claude.ai/code interface. The key difference is where the session runs: Remote Control executes on your machine, so your local MCP servers, tools, and project configuration stay available. A cloud session executes on cloud infrastructure, Anthropic-managed by default.

Use Remote Control when you're in the middle of local work and want to keep going from another device. Use a cloud session when you want to start a task without any local setup, work on a repo you don't have cloned, or run multiple tasks in parallel. A [project](https://code.claude.com/docs/en/claude-projects.md) combines the two: its threads run in the cloud, and it uses Remote Control to [run a thread on your computer](https://code.claude.com/docs/en/claude-projects.md#run-a-thread-on-your-own-computer) when you ask for one there.

Claude Code offers several ways to work when you're not at your terminal. They differ in what triggers the work, where Claude runs, and how much you need to set up.

| | Trigger | Claude runs on | Setup | Best for |
| :- | :- | :- | :- | :- |
| [Remote Control](https://code.claude.com/docs/en/remote-control.md) | Start or drive a session from [claude.ai/code](https://claude.ai/code) or the Claude mobile app | Your machine (CLI, Desktop, or VS Code) | Run [`claude remote-control` or `/remote-control`](https://code.claude.com/docs/en/remote-control#start-a-remote-control-session) | Steering in-progress work from another device |
| [Channels](https://code.claude.com/docs/en/channels.md) | Push events from a chat a

[The verbatim page text stops here, 39941 of 72138 characters in; re-fetching this URL returns the same split. What follows is a model-extracted summary, for your request, of the remaining 32197 characters.]
**Note:** The excerpt starts partway through a table and omits the introduction and several sections, including "Start a remote control session," "Connect from another device," "Trusted Devices," and "Requirements." I didn't open any linked pages, so these answers cover only the text provided.

**1. What Remote Control is and how it works**

The page has no full definition, but it describes the mechanism:

- "Remote Control runs as a local process." The session runs on your machine, and a browser or app connects to it. Troubleshooting says a "Remote Control disconnected" message means "your browser or app lost contact with Claude Code on your computer."
- The local process must keep running. If you close the terminal or stop `claude`, "the session goes offline until you bring it back."
- "Remote Control requires a claude.ai subscription" (a troubleshooting heading).
- Server mode lets you "run multiple concurrent sessions from a single process."
- Push notifications: "A push can arrive when a long-running task finishes or when Claude needs a decision from you."

**2. Sharing, viewers, or public access**

The page contains no sentence about sharing a session with other people, adding viewers, or making a session public. The closest access-related text is:

- "Use the same account and organization you use for Claude Code in the terminal."
- "Remote Control needs both the cloud sessions permission" (followed by the Claude Code remote control permission), which applies to Enterprise custom roles.
- "Remote Control is off by default on Team and Enterprise plans."

These suggest access is tied to your signed-in account and organization, but the page doesn't say whether anyone else can join.

**3. Uploading or moving a local CLI session to claude.ai**

The page doesn't say that a local session or its history can be uploaded or moved to claude.ai. Its resume-related text describes reconnecting, not transferring:

- "Claude Code reconnects to the Remote Control session recorded in that conversation." (This applies when you use `claude --resume` or `claude --continue`.)
- If the previous session can't be restored, "Claude Code leaves the conversation's earlier messages out of the new session."

The related "Use Claude Code in the cloud" resource describes running sessions "in the cloud instead of your machine," which is a separate product. The page doesn't describe migrating a local session to it.
</fetched-web-content>
````

---

### 12. Tool result

*2026-12-26 23:38:19 IST · saved record 22*

Tool: **WebFetch** · call `[TOOL CALL 1103]`

<!-- copy line=22 part=0.0 field="result" bytes=41391 fenced=1 -->
```text
Fetched https://code.claude.com/docs/en/changelog (HTTP 200 OK, text/markdown, 1756219 characters, truncated to the first 39946, then a model-extracted summary of the rest; the final 1616273 characters were not read — to read on, call WebFetch again with the same url and offset: 139946).
<fetched-web-content>
---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://code.claude.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

> ## Documentation Index
> Fetch the complete documentation index at: https://code.claude.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Claude Code changelog

> Release notes for Claude Code, including new features, improvements, and bug fixes by version.

This page is generated from the [CHANGELOG.md on GitHub](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md). Longer releases are grouped by type of change, with long lists of improvements and bug fixes collapsed.

Run `claude --version` to check your installed version.

**2.1.358**

December 24, 2026

* Windows: Improved auto mode to check an `rm` in Git Bash whose target isn't written out, such as `cd out && rm -rf *`, instead of asking or refusing

**2.1.357**

December 23, 2026

* Bug fixes and reliability improvements

**2.1.356**

December 22, 2026

* Bug fixes and reliability improvements

**2.1.355**

December 22, 2026

* Bug fixes and reliability improvements

**2.1.354**

December 21, 2026

**Added**

* Added Claude Opus 5.6 (`claude-opus-5-6`), now the default Opus model on most plans and providers — 1M context, $4/$20 per Mtok
* Added Claude Sonnet 5.6 (`claude-sonnet-5-6`), now the default Sonnet model on most plans and providers — 1M context, $2/$10 per Mtok
* Added fast mode for Opus 5.6 on Google Cloud's Agent Platform (Vertex) and Claude Models on Google Cloud (Anthropic managed)
* Added sending local files to connectors that support it (terminal, VS Code, desktop app; not `-p`). Claude asks before the first file to each. On Team and Enterprise, an owner turns on File transfers
* Added saving files that connectors offer, in `connector-downloads` under `~/.claude/projects` (terminal, VS Code, desktop app; not `-p`). On Team and Enterprise, an owner turns on File transfers
* Added Shift+Up/Down (Apple Terminal: Ctrl+X then = or -) to set effort (on clouds, newest models only); not on Claude apps gateway or Claude API with telemetry off (anthropics/claude-code#61904)
* Added `sandbox.filesystem.ask`: paths that sandboxed commands can't open until you allow them on a prompt
* Added a notice when you resume a conversation in a terminal while it's still open in the desktop app or another terminal, because the two can't see each other's work
* Added a start-up warning and a `/status` line when auto memory's `MEMORY.md` is over its 200-line or 25KB load limit
* Added horizontal scrolling with the mouse for wide tables and code blocks in fullscreen, except on third-party providers; set `CLAUDE_CODE_HORIZONTAL_SCROLL=0` to wrap them instead
* Added image thumbnails to the fullscreen transcript in iTerm2 3.7.9 and later, except in tmux and on third-party providers
* \[VSCode] Added optional system notifications to the new look for when Claude needs you while you're in another window (turn on `claudeCode.systemNotifications`)
* \[VSCode] Added a dismissible warning when `DISABLE_PROMPT_CACHING` or a per-model variable such as `DISABLE_PROMPT_CACHING_OPUS` turns prompt caching off
* \[Code Review] Added optional monthly spend limits per repository in Code Review admin settings: set a default for each repository, or a limit for just one, so a busy one doesn't use up your budget

**Changed**

* Changed Opus 5.5 and Sonnet 5.5 picks saved to your account to move to 5.6 (on Enterprise, once an admin allows it); model IDs in settings stay. To go back, use `/model claude-opus-5-5`
* Changed effort to start at medium on Opus 5.6 and Sonnet 5.6: a level or auto-compact window you saved for Opus 5.5 or Sonnet 5.5 doesn't carry over. Set it again with `/effort` or `/autocompact`
* On Enterprise plans, Opus 5.6 and Sonnet 5.6 are off at first, and an admin can turn them on. `opus`, `sonnet` and saved 5.5 picks then use them; the default stays on Opus 5.5 for now
* Opus 5.6 and Sonnet 5.6 aren't available yet on Amazon Bedrock's Mantle endpoint (`bedrock-mantle`)
* Changed new sessions with fast mode on, in the terminal and VS Code, to stay on Opus 5.5 where Opus 5.6 can't run fast; pick Opus 5.6 in the model menu to switch
* Changed the default Opus to one that requires data retention, unless your organization is confirmed for zero data retention with it; to stay on Opus 5.5, set `ANTHROPIC_DEFAULT_OPUS_MODEL`
* Changed the Claude apps gateway to stay on the 5.5 models: `auto_include_builtin_models` leaves out Opus 5.6 and Sonnet 5.6, which are refused until an admin lists them under `models`
* Changed the default model on Microsoft Foundry to Sonnet 5.6. Deploy `claude-sonnet-5-6`, or set `ANTHROPIC_DEFAULT_SONNET_MODEL` to a model you have deployed
* Changed Amazon Bedrock to stay on an older Opus and Sonnet in the EU, Japan and Australia while they have no 5.6 profile; `ANTHROPIC_BEDROCK_REGION_PREFIX=global` moves all models to global profiles
* Changed Opus and Sonnet to 5.6 on Google Cloud's Agent Platform and most Bedrock regions. With no quota, requests fail or hang: set `ANTHROPIC_DEFAULT_OPUS_MODEL` and `ANTHROPIC_DEFAULT_SONNET_MODEL`
* Changed `sonnet` and `opusplan` to Sonnet 5.6 in most Bedrock regions (was 4.5) and on Claude Platform on AWS (was 4.6), which turns the to-do list off; `CLAUDE_CODE_ENABLE_TODO_TOOLS=1` keeps it
* Changed terminal and VS Code sessions moved to Sonnet 5.6 on Amazon Bedrock to start in auto mode if no mode is set; set `disableAutoMode` to `"disable"` to stop it
* Reverted letting `SubagentStop` hooks block structured output or read it in `last_assistant_message` (added in 2.1.353); use a `PreToolUse` hook on `StructuredOutput`
* Updated the `/claude-api` skill for Opus 5.6 and Sonnet 5.6, with migration and prompting guidance, and to offer a one-line install of the `ant` CLI on Linux, WSL and macOS
* On Amazon Bedrock, a full model ID such as `claude-opus-5-6` can go to the `global.` profile if your region has none; to stay in your region, map it to a regional profile in `modelOverrides`
* Changed Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed) and Amazon Bedrock (Mantle) to switch to an older Opus or Sonnet when your account lacks the new one
* Changed `enforceAvailableModels` to keep the previous default model when the list allows it but not the new one, instead of taking the first entry
* Changed skills and commands with `model: opus`, `sonnet` or `haiku` on Amazon Bedrock, Google Cloud's Agent Platform and Microsoft Foundry to use the session's version of that family
* Changed the 5.6 models on Google Cloud's Agent Platform to use the region set for 5.5 (5.5 stays if it lacks them), unless `VERTEX_REGION_CLAUDE_5_6_OPUS` or `VERTEX_REGION_CLAUDE_5_6_SONNET` is set
* Changed `/fast` in the terminal on Google Cloud's Agent Platform to switch to Opus 5.6 where it can run fast
* Changed `"fastMode": true` in `--settings`, which Opus 5.5 ignored on Google Cloud's Agent Platform, to run Opus 5.6 fast there at double the price (`global`, `us` and `eu` regions; no notice in `-p`)
* Changed (breaking) `sonnet`: Sonnet 5.6 gives an error if `CLAUDE_CODE_EXTRA_BODY` sets thinking to `disabled` or `between_tools`; drop that setting, or pin Sonnet 5.5, which accepts `between_tools`
* Changed MCP sign-ins that Claude starts to finish from your browser again, without the second question in Claude Code that 2.1.353 added
* Changed `mcp_tool` hooks to retry, so they may run twice, instead of blocking when their server restarts or its connection keeps dropping; set `"onFailure": "block"` to block if the retry fails
* Changed managed `PostToolUse` hooks: a failed tool call now stays an error when they rewrite its output, so they can't turn it into a success
* Changed Bedrock requests with betas off or after a failed stream to wait up to 15 minutes and retry less, unless `CLAUDE_CODE_RETRY_WATCHDOG` is set; `CLAUDE_STREAM_IDLE_TIMEOUT_MS=300000` undoes it
* Changed plugins installed from npm to need npm 7 or later; a wrapper around `npm` has to pass on `NODE_OPTIONS` and stay in the same folder
* Changed `forceLoginOrgUUID`: with `forceRemoteSettingsRefresh`, some sessions with a login from another organization no longer start; run `claude auth logout`, then `claude auth login`
* Changed `/rewind` to keep the current permission mode when you pick a prompt from before a resume or `/branch`; a plan mode prompt still turns plan mode on (anthropics/claude-code#104342)
* Changed @-mentions to leave out some symlinks that lead outside the project; to attach one, add a `Read` allow rule for the file that it leads to
* Changed status summaries and `--bg` names to send an `inference_geo` set in `CLAUDE_CODE_EXTRA_BODY`, using the session's model if the small model (`ANTHROPIC_DEFAULT_HAIKU_MODEL`) is Haiku 4.5
* Changed detailed beta tracing so that `OTEL_LOG_ASSISTANT_RESPONSES=0` also leaves `response.model_output` off request spans; unset it or set it to `1` to keep the attribute
* Changed most animations to hold still on Linux when GNOME is set to reduce motion. To bring them back, turn off "Reduce motion" in `/config`
* Changed cloud and Remote Control sessions to skip a connector with a reserved name, such as `workspace`, when the connector list updates, as they do at startup. Rename the connector to use it
* Windows: Changed project agents, commands and `.mcp.json` files that link to a network share to load once the folder is trusted
* Removed the "Sandbox blocked" line above the input: blocked sites show under the command that was blocked, and the notice that a background command ended gives their number
* Self-hosted runner: Changed the error for a refused repository setting to name the file and the entry. Update alerts that match the old text: look for `[runner:session] repo-committed`
* Self-hosted runner: Changed the default Opus and Sonnet; without access or quota, sessions can fail, hang or switch model. Set both `ANTHROPIC_DEFAULT_OPUS_MODEL` and `ANTHROPIC_DEFAULT_SONNET_MODEL`
* Self-hosted runner: Those two variables don't cover a session sent `claude-opus-5-6` by name. If your gateway lacks it, add it, or set `"fallbackModel": ["claude-opus-5-5"]` in the runner's settings
* \[VSCode] Changed Session history in an editor tab to open the picked session in a new tab while Claude is working, so closing that tab no longer stops the work
* \[VSCode] Changed chat text in the new look to use your theme's text color instead of a stronger one, with bold one step stronger (anthropics/claude-code#118341)

**6 improvements**

* Improved `/goal`: it takes up to 8,000 characters, up from 4,000, Claude stops sooner once the goal is met, and it says when only a limit such as "or stop after 20 turns" ended the goal
* Improved subagents after you decline one of their tool calls: they're less likely to look for another way to do it
* Improved subagents resumed after your plan's usage limit: they're now told that files may have changed, so they're less likely to overwrite edits you made during the wait
* Improved sandbox permission prompts in fullscreen mode: you can now click a choice to answer, as well as press its keys
* Improved `/doctor prompt-audit` to check saved memories and find writing-style rules, such as "sacrifice grammar", that make Claude's writing worse
* \[VSCode] Improved the sandbox question under a blocked command: text typed while it has focus goes to the message box, and isn't lost when the question closes

**99 bug fixes**

* Fixed `claude -p --json-schema` and workflow agents with a schema reporting success when the content filter stopped the reply (regression in 2.1.353)
* Fixed updates through npm failing on Linux and macOS when the home folder's path has a backslash (regression in 2.1.353)
* Fixed `/code-review --base <branch>` often reviewing that branch instead of your own changes (regression in 2.1.349)
* Fixed subagents limited to Read, Grep and Glob receiving your recent messages in auto mode (regression in 2.1.347)
* Fixed deleting a background session removing its worktree along with the uncommitted changes of another stopped session that was started inside it
* Fixed a background subagent with its own worktree editing your main checkout if it had changed nothing yet and was resumed after a usage limit or its turn limit
* Fixed worktrees and branches of finished agents sometimes being left behind when several agents end at the same time
* Fixed saves over sshfs emptying or corrupting a file when the server could not store the new content; the save now fails and the old file is kept
* Fixed the late or missing warning in the terminal when a broken link or a file in `~/.claude/projects` stops a conversation from being saved: it now shows at the first failed save and names the folder
* Fixed pressing Up after you queued a slash command such as `/clear` and then a message: it joined the two, so the message was never sent
* Fixed `claude -p` sometimes exiting before a background subagent reported back, when its Monitor or background command ended or it got a message just as it finished
* Fixed `claude -p` stopping background subagents and workflows after 10 minutes while a scheduled wakeup still kept the run open
* Fixed `claude -p` sometimes staying open after background work had finished, and then ending on a second answer, because of a fallback timer that Claude had set
* Fixed `claude -p` sometimes printing no reply when it was stopped by SIGTERM or Ctrl+C while waiting for background work
* Fixed `claude -p` exiting 1 with "No messages returned from query" when a usage-limit update arrived after the result (anthropics/claude-code#103253)
* Fixed `claude -p --json-schema` returning no structured output when `--agent` names an agent with a `tools` list
* Fixed prompt cache misses after a restart in `claude -p` and Agent SDK sessions, caused by a hint about charts in the system prompt that came and went
* Fixed a subagent losing the result of its own subagent if that ran over two minutes, in cloud sessions
* Fixed Claude blindly repeating a tool call after a cloud session was shut down mid-reply: it's now told that the call had started and its outcome is unknown
* Fixed Claude stopping partway to ask what to do when you request more subagents than can run at once: it now starts the rest as others finish
* Fixed Claude sometimes launching the next batch of subagents right after you stop all agents with Ctrl+X Ctrl+K
* Fixed the web search limit not resetting for running subagents after you send a follow-up message in the desktop app, VS Code and cloud sessions
* Fixed `claude stop`, `attach`, `logs`, `respawn` and `rm` not accepting the full session ID that `/status` shows
* Fixed the reply box in `claude agents` closing when the list re-sorted, which sent the rest of the reply to a new or different session
* Fixed reminders and `/loop` running twice when a session is open in two windows: they now run once, in the window you last wrote in
* Fixed Claude sometimes starting again by itself while a `/goal` is active: within a minute after you press Esc, or at a check-in after a usage limit resets when you've turned off auto-continue
* Fixed `/goal` not setting a goal, or losing the file, when sent with a file attached in cloud and Remote Control sessions
* Fixed `claude --model default` failing on Amazon Bedrock, Google Cloud's Agent Platform and Microsoft Foundry when the default model isn't enabled
* Fixed turns failing on Foundry, Bedrock and Vertex when a model alias and its `--fallback-model` or `fallbackModel` list were all unavailable: an older version of the model now answers
* Fixed skills and commands with `model: opus` or `sonnet` using the session's model when `availableModels` or your organization allows only an older version
* Fixed the offer of a newer model on Bedrock and Vertex: a Yes could move a pinned model to another region, such as from `eu.` to `global.`, and the offer came back if project settings pin the model
* Fixed `/model` replacing a saved alias such as `sonnet` or `opus[1m]` with a fixed model ID when you pressed Enter on its row with a third-party provider, so it stopped following newer models
* Fixed picking Sonnet in `/model` on Microsoft Foundry or Bedrock Mantle making later sessions fail when the newest Sonnet isn't available
* Fixed requests failing when a Claude apps gateway lists a model only under a provider's ID, such as `eu.anthropic.claude-opus-5-5`, and `haiku` and background requests when it lists only Haiku 5.5
* Fixed conversations on the default model sometimes switching models when the login expired partway through and was renewed with `/login`
* Fixed a session staying on a skill's or command's `model`, meant for one turn, after you move it to the background or use `--continue` or `--resume`
* Fixed fast mode staying on for the rest of the turn and in subagents after it was switched off
* Fixed long replies on Microsoft Foundry and Google Vertex AI being cut off after 5 minutes while the server was still sending keep-alive pings
* Fixed long answers on Amazon Bedrock never arriving, or being given up after 5 minutes and requested again, with `CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS` set or after a stream fails
* Fixed every message and `/compact` failing with "does not support image input" after an image reached a model that takes none; it now answers without images instead of using `--fallback-model`
* Fixed an API error when a damaged PNG was read or pasted, and good images being dropped from the conversation when the Claude API refused a damaged one beside them
* Fixed every later message failing behind some gateways after a command printed NUL bytes, as `find -print0` does
* Fixed sign-in failing for some MCP servers that use Microsoft Entra ID, because Claude Code added a slash to the server's address
* Fixed `claude mcp login` signing you out of the MCP server when run without a terminal, such as in CI or over `ssh` without `-t`
* Fixed `/mcp` and `claude mcp list`, `get` and `login` showing raw HTML when an MCP server answers client registration with an error page; they now say what to check, such as the API key
* Fixed `mcp_tool` hooks sometimes being skipped just after their MCP server's session expired, mainly in `claude -p` and the SDK, and staying off after a remote HTTPS server had refused connections; set `"onFailure": "block"` to block the action when the hook gives no answer
* Fixed SessionStart, Setup, CwdChanged and FileChanged hooks being skipped when the config folder is read-only
* Fixed prompt hooks giving no verdict behind a gateway that doesn't serve the default model yet: they now also try the older model that the conversation falls back to
* Fixed a plugin newly enabled in server-managed settings staying off in VS Code and the desktop app while older settings were cached
* Fixed a missing warning for MCP deny and ask rules with a `C:/` path and no parameter name, and Claude not being told when a rule it saves, such as a `Write(path)` deny rule, won't work
* Fixed auto mode blocking safe actions behind gateways that send the stop reason `END_TURN` in capitals
* Fixed auto mode asking for permission when `cp`, or `sed -n` with `$` or a pattern, only reads a file through a symlink that leads out of the working directories
* Fixed auto mode making parallel subagents repeat Claude in Chrome actions when they work on different sites
* Fixed memory growing with every tool call in auto mode in repositories with many tracked branches
* Fixed needless Bash permission prompts on Bedrock, Vertex, Foundry and gateways: for a `cd` and then only allowed reads when a `Read` deny rule is set, and for `$$(` that is only text
* Fixed `/permissions` sometimes showing none of a project's saved rules in an open session
* Fixed Claude asking you to approve entering a worktree, then failing with "Cannot enter an existing worktree", in sessions that started outside a git repository
* Fixed some healthy worktrees being refused, with advice to remove their `.git` entry, when `git` was briefly slow to answer, as on a busy Windows machine
* Fixed `grep` in the Bash tool hiding lines or keeping blank ones with filters such as `grep -vE '(^#|^\s*$)'`
* Fixed `module`, `ml` and `spack` not being found in Bash commands on accounts that have no `~/.bashrc` or `~/.zshrc`
* Fixed `fnm use` having no effect in Claude Desktop's Code tab on Macs with fnm set up in `~/.zshrc`
* Fixed Claude not being told that a command's long output was cut when it couldn't be saved, or that Grep and Glob results are partial when a message sent with "Send now" stopped the search
* Fixed sandboxed commands sometimes failing to start on Linux when several sessions run at once, and continuing to run on macOS after Claude Code was killed or crashed
* Fixed a cause of unexpected logouts: an idle session renewing its login while a sleeping laptop was briefly awake
* Fixed every prompt failing with a 401 once the sign-in expired, when a leftover `.oauth_refresh.lock` folder had a file in it
* Fixed your subscription plan not being saved after a brief server or network error during sign-in, which could make Sonnet the default model
* Fixed `/usage` Stats showing token totals two to three times too high: each response now counts once, so your totals drop; saved ones are corrected for days whose transcripts are still on disk
* Fixed `/usage` Stats leaving out Workflow agents and the start of sessions whose transcript is over 100 MB
* Fixed `/feedback` saving a file instead of sending your report, and the session survey not showing in VS Code, on a Console sign-in without an API key
* Fixed Macs failing to connect with `NODE_OPTIONS=--use-system-ca`: on every OS it now keeps the built-in certificates, unless `CLAUDE_CODE_CERT_STORE=system` is set (anthropics/claude-code#91426)
* Fixed push notification switches in `/config` overwriting each other's value across devices, and not saving after the sign-in expired; a failed save now shows a warning
* Fixed a queued message taking the lines you had selected in your IDE for your next message
* Fixed CLAUDE.md imports that go through a link to a file outside the project being left out without asking (anthropics/claude-code#113267)
* Fixed background command and monitor output staying in the temp folder after a normal exit with `--no-session-persistence` or `CLAUDE_CODE_SKIP_PROMPT_HISTORY`; background sessions keep theirs
* Fixed the end of a long prompt being cut off below the task list in fullscreen mode
* Fixed Claude Desktop's Code tab asking for permission to read a file that you attached while Claude was working
* Fixed Claude Desktop's Code tab showing no diff for files that a shell command edited when a `PostToolUse` hook runs for Bash, and sometimes ignoring a project's `alwaysThinkingEnabled` setting
* Fixed model switching failing, and auto mode blocking a command, in Claude Desktop after a third-party provider's token expired
* Linux: Fixed some copied text, such as certificates and Perl code, not pasting in other apps on Wayland when `wl-copy` is installed
* Remote Control: Fixed a failed start deleting a returning session's worktree and unpushed commits. Folders from a `WorktreeCreate` hook stay too; if that hook then fails, back up and remove the folder
* Remote Control: Fixed files sent from sessions served by `claude remote-control` not opening in the Claude mobile apps
* Remote Control: Fixed sessions looking idle in the Claude apps after an API error or usage limit, or appearing to keep working after Claude Code couldn't load your organization's required settings
* Remote Control: Fixed faults under `ALL_PROXY` alone: a bare domain in `NO_PROXY` not covering its requests, slow quitting behind a silent proxy, and a stray `%` in a proxy login stopping start-up
* Windows: Fixed long commands being refused or failing to start: Bash over about 30,000 characters, such as one that writes a long file, and PowerShell over about 32,000
* Windows: Fixed "EMFILE: too many open files" errors in auto mode in repositories with hundreds of git worktrees (regression in 2.1.348)
* Windows: Fixed some Grep and Glob searches, mostly in subagents, failing with "Refusing to search" when a relative `Read` deny rule is set
* Windows: Fixed Claude's reply briefly disappearing or showing late when a background task or queued prompt started the next turn
* Windows: Fixed `/desktop` and `claude --desktop` saying that Claude Desktop isn't installed on PCs where company policy blocks registry tools
* Self-hosted runner: Fixed `git status`, `git diff` and other git reads failing without workspace trust on a split index, unless `index.sparse` is in use too (regression in 2.1.353)
* Self-hosted runner: Fixed start-up reporting `found <none>`, as if git were missing, when `git --version` fails or hangs, for example on a malformed git config file
* \[VSCode] Fixed number keys not answering permission prompts from the message box: type the number, then press Enter to confirm (anthropics/claude-code#117825, anthropics/claude-code#118211)
* \[VSCode] Fixed a case where saving a terminal diff to accept it lost Claude's edit or unsaved text you had typed in the file
* \[VSCode] Fixed an unsent prompt in the side bar sometimes being lost when VS Code crashes or is closed and reopened
* \[VSCode] Fixed Claude finishing a rewound prompt, or redoing a rewound edit when a background task ended, in the original session that you had rewound from
* \[VSCode] Fixed Rewind leaving out prompts from before a compaction after a window reload (see "Show older messages" in its list), and rewind or fork just after `/compact` losing skills and `/goal`
* \[VSCode] Fixed plan mode being lost on a rewind or fork at a session's first prompt, or turning into auto mode when a new session with an unsent message is reloaded or moved to another window
* \[VSCode] Fixed the chat jumping to the end when you answer a permission prompt or question after scrolling up, and the new look scrolling away from what you read when a command finished
* \[VSCode] Fixed the panel giving no sign that a failed request is waiting to be retried when the new look is off
* \[Remote Control] Fixed some sessions ending for good if you opened them while your computer had been asleep for several hours; they can now continue once it wakes up

**2.1.353**

December 18, 2026

**Added**

* Added `earlier_results` to `claude -p --output-format json`: the answers of earlier turns, when background work starts another turn
* Added `ctrl+x d` to deny a blocked site or command and go on to the next prompt
* Added image thumbnails to the fullscreen transcript in Ghostty and kitty, except on third-party providers; click to enlarge, or set `CLAUDE_CODE_IMAGE_THUMBNAILS=0` to turn them off
* Added tooltips that show a link's address on hover in fullscreen, except on third-party providers
* Added a hand pointer over buttons and links in fullscreen in Ghostty, kitty and foot, except on third-party providers
* Added retirement warnings for Claude Opus 4.1, which retires on Bedrock on January 8, 2027 and was retired on Vertex on September 14, 2026; use `/model` to switch
* Added a Claude in Chrome section to `claude doctor` that shows when your organization's policy disables it and names the policy key
* Added `claude doctor` warnings on macOS and Linux for Windows-style sandbox paths in your own settings, and for a managed `sandbox.enabled: false` that turns off your own sandbox setting
* Mods: Added an `{ asApp: true }` option to `$.mcp.call`, to call MCP tools marked app-only (`_meta.ui.visibility: ["app"]`), which stay hidden from the model
* Self-hosted runner: Added support for Claude Tag configurations on self-hosted environments through `claude self-hosted-agent-proxy` (public beta, Linux)
* Self-hosted runner: Added `--hide-token-from-sandbox` (not on Windows), which gives commands in the Bash sandbox a stand-in for the session token
* \[VSCode] Added `/plugin install <plugin>@<marketplace>` and `/plugin install <plugin> --marketplace <source>`, which open that plugin's install step
* \[Claude Code on the web] Added `with-network-secrets` for cloud environment setup scripts: put it before a command to use the environment's network secrets, such as for your company's own registry
* \[Code Review] Added a "Pull request" choice to the cost CSV in Code Review admin settings: one row for each pull request reviewed in the dates you choose, with its review count and cost

**Changed**

* Skills from MCP servers are now generally available
* Changed `x-api-key` on requests with `ANTHROPIC_AUTH_TOKEN` and a custom `ANTHROPIC_BASE_URL`: only `ANTHROPIC_API_KEY`, `apiKeyHelper` or a custom header sets it; set one if your proxy answers 401
* Changed auto mode to show Claude the block rules from your settings (`permissions.deny`, `autoMode.soft_deny`, `autoMode.hard_deny`), on every provider, so it runs into them less often
* Changed MCP sign-ins from a link that Claude gives you: after you finish in your browser, Claude Code asks you to confirm, with No selected; sessions that can't ask are sent to `/mcp`
* Changed the folder trust dialog at launch to show only the folder or repository being trusted, one warning and a docs link, in place of lists of its rules, hooks and settings files
* Changed the prompt about a site that the sandbox blocked to two short lines under the blocked call; a green line confirms a site that you allowed
* Changed a sandbox site's "always allow" to end as soon as you delete its rule in `/permissions`, with no restart, in foreground sessions
* Changed `/background` to ask first when a running sandboxed command would lose its network access
* Changed web fetches to show as a single tool call, without a subagent row under the prompt or a separate "Message from @web-fetch" line
* Changed most animations to hold still when your Mac's Reduce Motion setting is on. To bring them back, turn off "Reduce motion" in `/config`
* Changed dialogs such as `/model` to dim the transcript in fullscreen, except on third-party providers; set `CLAUDE_CODE_DIM_BEHIND_DIALOGS=0` to turn this off
* Changed invisible characters to show as `U+` codes, which copied text includes, except on third-party providers; set `CLAUDE_CODE_SHOW_HIDDEN_CHARACTERS=0` to turn this off
* Changed desktop notifications on most claude.ai accounts to show the session's name and the start of Claude's reply; to hide them, turn off "Show previews in local notifications" in `/config`
* Changed `disableAllHooks`, `disableSkillShellExecution` and `"skipWebFetchPreflight": false` in user settings to win over a project's `.claude/settings.json`, but not over `settings.local.json`
* Changed `mcp_tool` hooks to block the action they guard in some cases when their server's connection or session is lost; set `"onFailure": "continue"` on the hook to let the action go ahead
* Changed Claude Code to ask for approval when a gateway's managed settings turn on `sandbox.autoAllowBashIfSandboxed`
* Changed `claude plugin disable --all` to leave built-in plugins that are on by default alone; if an earlier run turned one off, run `claude plugin enable cc-plugin-<name>@builtin`
* Changed native installs, from January 6, 2027, to stay on their version when a release channel moves back to a release before 2.1.353; `claude install <version>` still installs it
* Removed the long notice shown in the terminal the first time you switch to auto mode
* Self-hosted runner: Changed (breaking) git reads without workspace trust to fail on a split index, which `git update-index --no-split-index` undoes, and to refuse to search submodules
* \[VSCode] Changed the sandbox's question about a blocked site to show under the command that was blocked, with short answers, in place of a card above the message box
* \[VSCode] Changed Claude's tools for listing your open tabs and reading recent terminal commands to also work with telemetry off, and the first one also on Bedrock, Vertex and Foundry
* \[VSCode] Changed the "Anthropic Console" sign-in to no longer create an API key on most setups. To create one, choose "Anthropic Console (API key)"
* \[Claude Code on the web] Deprecated connections from cloud sessions to servers that support only DSA or the original Diffie-Hellman: they end on or after January 4, 2027; update such servers by then
* \[Code Review] Changed Code Review to stop looking for errors your compiler or type checker would catch, so its comments focus on bugs that show up when the code runs

**8 improvements**

* Improved the Bash permission prompt: for an `rm -r` on its own with a relative path, such as `rm -rf build`, it shows the folder the command runs in
* Improved the prompt after auto mode blocks a command: it shows Claude's description of the command, and comes up only when auto mode gives a reason for the block
* Improved workflows: in cloud and Remote Control sessions they can continue by themselves after a restart, and a resumed one no longer reruns agents that had finished out of order
* Improved auto-compact on Bedrock, Vertex and Foundry, and with telemetry off: it no longer starts too late with code or non-English text, and Claude reads messages sent during it right after
* Improved `claude --resume` in sessions that you used in the desktop app: the app's notes to Claude are now one line, not shown as your own message
* Improved CPU usage during a turn, most of all with many permission rules
* Improved the `/claude-api` skill: guides for Managed Agents in C# and for batches and files in Ruby and Rust, and code that fits the current Anthropic SDKs and uses their built-in helpers
* \[Claude Code on the web] Improved scheduled task notifications: you can now also be told when a run starts but then fails (usage limits aside), usually once until a run works again

**90 bug fixes**

* Fixed an invalid managed `sandbox` value, such as `false`, turning the sandbox on and blocking all sites on macOS (regression in 2.1.352)
* Fixed a plugin's settings, secrets and data being deleted before managed `pluginRedirects` could move the plugin, when its old marketplace stopped listing it and `forceRemoveDeletedPlugins` was on
* Fixed subagents starting in an empty folder after the folder Claude Code was started in is renamed or removed (regression in 2.1.348)
* Fixed `--teleport` refusing to switch to a cloud session's branch after a push from elsewhere, such as GitHub's Update branch: it now takes the session's own last commit (regression in 2.1.348)
* Fixed `find` commands in the Bash tool that use both `-prune` and `-delete` deleting files in the pruned folder (macOS and Linux); such commands are now refused
* Fixed `/rewind` overwriting or deleting files that only the previous conversation edited, after `/resume` into a conversation with no checkpoints
* Fixed `/rewind` restoring the wrong text on macOS and Windows after resuming a compacted session without a restart, and, in resumed sessions, skipping files changed by a prompt you had taken back
* Fixed Claude overwriting your saved edits to a small file after you @-mentioned other lines of it, and to a Jupyter notebook that you saved while Claude was reading it
* Fixed `claude purge` deleting memory and other files shared with a similarly named project (it now leaves and lists them), and skipping some subfolders' sessions
* Fixed sandboxed commands losing the end of an HTTPS download when the server closes the connection first, as it does for Python's `urllib` (anthropics/claude-code#99650)
* Fixed a queued message, a background task's report or an active `/goal` restarting work you had stopped, on Bedrock, Vertex and Foundry, or with telemetry off
* Fixed background commands being stopped when the terminal is closed while a session is still moving to the background
* Fixed Claude missing finished background commands and agent results when you stop background agents with Ctrl+X Ctrl+K
* Fixed `claude -p` and the SDK returning an empty result when a reply switched to a fallback model partway through
* Fixed `structured_output` missing from `claude -p --output-format json --json-schema` when background work or another session's message started a later turn
* Fixed every later message in a conversation failing with an API error after Claude made a tool call with very deeply nested input
* Fixed every turn failing with a 400 error when the system prompt was only whitespace
* Fixed Claude writing made-up tool calls and test results when all tools are turned off with `--tools ""`
* Fixed Claude being told you refused every queued tool call when you said No to one, and, in the desktop app and VS Code, that you refused a running call when you denied another
* Fixed tool calls that Claude put after a short `sleep` or Playwright's `browser_wait_for` running before the wait ended, which could show Claude a stale page or file
* Fixed auto mode denying some actions because its safety check failed when it ran on Opus 5
* Fixed Claude not using an MCP web search or fetch tool in auto mode when settings deny the built-in `WebSearch` or `WebFetch`
* Fixed file reads and searches that Claude had lined up but not started still asking for approval after you switch to auto mode
* Fixed auto mode refusing a tool call once, so that Claude had to send it again, after a hook changed that call or an earlier one in the same reply
* Fixed permission prompts not showing why auto mode asked about a file, Chrome or a workflow
* Fixed `SubagentStop` hooks being unable to block a subagent that reports through `SubagentHandback` (up to `CLAUDE_CODE_STOP_HOOK_BLOCK_CAP` times); `last_assistant_message` now holds that report
* Fixed `FileChanged` hooks no longer firing for their `matcher` files after a Bash command ended in a folder outside the project
* Fixed attached images and files being dropped ahead of newer tool screenshots in long sessions on Bedrock, Vertex, Foundry and gateways, and Claude saying you never attached a dropped image or PDF
* Fixed idle compaction repeating after every pause, while freeing almost nothing, in sessions with many tools or large instruction files
* Fixed Claude Desktop's Code tab and cloud sessions saying nothing when automatic compaction keeps failing
* Fixed MCP tool calls failing with "transport dropped mid-call" or "connection closed" when only an HTTP server's notification stream had dropped, or while waiting for you to answer its question
* Fixed Claude Code not reconnecting to HTTP MCP servers that answer with errors such as "Invalid session ID" after a restart
* Fixed a case where an MCP tool call could run twice after an HTTP server rejected another request's credentials
* Fixed the debug log missing stderr from connected local (stdio) MCP servers
* Fixed MCP tool list changes being missed while a tool call started just after the server connected was running, and new tools disappearing when an older tool list arrived late
* Fixed Stop not ending an MCP tool call waiting for its server to restart, or, in cloud, SDK and Remote Control sessions, a Bash command still running after a message interrupted the turn
* Fixed marketplace and plugin installs and updates failing when git is set up for Git LFS but `git-lfs` is missing; installs now say when files came as LFS pointers
* Fixed holding Enter after `/plugin`, `/plugin enable`, `/plugin disable` or Uninstall accidentally installing plugins or turning the wrong one on or off
* Fixed `claude plugin install --config` saying only "already installed" after it saved new option values (anthropics/claude-cod

[The verbatim page text stops here, 39946 of 1756219 characters in; re-fetching this URL at the same offset returns the same split. What follows is a model-extracted summary, for your request, of the remaining 1716273 characters (its final 1616273 characters were not read at all).]
**No matching entries.** The visible text has no changelog entries about sharing a session or conversation, or a `/share` command.

Two entries are related but don't describe sharing:

- **2.1.348 (December 15, 2026):** "Added a Copy conversation button to some cloud and Remote Control sessions." This copies the conversation, but it doesn't share it with anyone.
- **2.1.347 (December 14, 2026):** "`/desktop` asks before it copies your session to Claude Desktop." This moves your own session to the desktop app.

**The page was not fully read.** The text begins mid-entry ("e#102304)") and is cut off by "[Content truncated due to length...]" right after a 2.1.341 entry about the self-hosted runner. The rest of 2.1.341 and all earlier releases weren't reviewed, so a matching entry could be in that missing portion.
</fetched-web-content>
```

---

### 13. Tool result

*2026-12-26 23:38:20 IST · saved record 23*

Tool: **WebFetch** · call `[TOOL CALL 1100]`

<!-- copy line=23 part=0.0 field="result" bytes=42155 fenced=1 -->
```text
Fetched https://code.claude.com/docs/en/commands (HTTP 200 OK, text/markdown, 61866 characters, truncated to the first 39947, then a model-extracted summary of the rest).
<fetched-web-content>
---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://code.claude.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

> ## Documentation Index
> Fetch the complete documentation index at: https://code.claude.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Commands

> Reference for commands available in Claude Code, including built-in commands and bundled skills.

Commands control Claude Code from inside a session. They provide a quick way to switch models, manage permissions, clear context, run a workflow, and more.

Type `/` to see the commands available to you, or type `/` followed by letters to filter. [How the command menu matches what you type](#how-the-command-menu-matches-what-you-type) covers highlighting, typos, and the few commands Claude Code hides from the menu until you type their full name.

A command is only recognized at the start of your message. Text that follows the command name becomes its arguments. At the terminal prompt, you can start one message with several [skills](https://code.claude.com/docs/en/skills.md#stack-several-skills-in-one-message): typing `/skill-a /skill-b do XYZ` loads both skills and passes the trailing text to each as arguments. Up to six skills can be chained.

If you send a command while Claude is responding, Claude Code queues it and runs it after the current turn finishes. Claude Code runs some commands immediately without interrupting the response, such as `/status`, `/tasks`, and `/usage`. In [fullscreen rendering](https://code.claude.com/docs/en/fullscreen.md), Claude Code also opens dialog commands such as `/theme` and `/help` immediately. Before v2.1.234, Claude Code queued those dialogs until the turn finished.

## Commands across a typical workflow

Most commands are useful at a specific point in a session, from setting up a project to shipping a change.

### First session in a repo

In your first session in a repository, run `/init` to generate a starter `CLAUDE.md`, then `/memory` to refine it, unless the repository already has an [`AGENTS.md`](https://code.claude.com/docs/en/memory#agents-md). Use `/mcp` to set up any servers the project needs, ask Claude to create any [subagents](https://code.claude.com/docs/en/sub-agents.md) you want, and run `/permissions` to set your approval rules.

### During a task

Before a large change in your task, run `/plan` to have Claude write a plan. `/model` and `/effort` adjust which model you're using and how much reasoning it applies. When the conversation gets long, `/context` shows what's filling the window and `/compact` summarizes it to free space. Use `/btw` for a side question that shouldn't add to the conversation history.

### Run work in parallel

Claude delegates side tasks to [subagents](https://code.claude.com/docs/en/sub-agents.md), and `/tasks` lists the current session's background work, including subagents that have finished. `/background` detaches the whole session to keep running as a [background agent](https://code.claude.com/docs/en/agent-view.md) and frees your terminal. For a large change that spans the codebase, `/batch` decomposes it into independent units and runs each in its own [worktree](https://code.claude.com/docs/en/worktrees.md). See [Run agents in parallel](https://code.claude.com/docs/en/agents.md) for how these approaches relate.

### Before you ship

Before you ship, run `/diff` to see what changed. `/code-review` checks the current diff for correctness bugs and can apply the findings with `--fix`; pass a PR number, such as `/code-review high 1234`, to review a pull request instead. `/review` is an alias. `/code-review ultra` runs a multi-agent review in the cloud. `/security-review` checks the diff for security vulnerabilities.

### Between sessions

To start fresh on a new task while keeping project memory, run `/clear`. `/resume` returns to an earlier conversation, `/branch` branches the current one to try a different direction, and `/fork` copies it into a new [background session](https://code.claude.com/docs/en/agent-view.md). `/teleport` pulls a cloud session into this terminal, and `/remote-control` lets you continue this local session from another device.

### When something is wrong

When something goes wrong in a session, `/rewind` rolls code and conversation back to a checkpoint. `/doctor` runs a setup checkup that diagnoses installation and configuration issues and can fix them, `/debug` diagnoses runtime issues, and `/feedback` reports a bug with session context attached.

## All commands

The table below lists all the commands included in Claude Code. Most are built-in commands whose behavior is coded into the CLI. Two kinds of entries are marked:

* **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills)**: a bundled skill. It works like skills you write yourself: a prompt handed to Claude.
* **[Workflow](https://code.claude.com/docs/en/workflows.md#bundled-workflows)**: a bundled [dynamic workflow](https://code.claude.com/docs/en/workflows.md) that fans work out across many subagents and runs in the background.

To add your own commands, see [skills](https://code.claude.com/docs/en/skills.md).

In the table below, `<arg>` indicates a required argument and `[arg]` indicates an optional one.

> [!NOTE]
>
> Not every command appears for every user. Availability depends on your platform, plan, and environment. For example, `/upgrade` doesn't show on Enterprise plans.

| Command | Purpose |
| :- | :- |
| `/access` | Open a read-only list of the verification programs your account is in, such as the [Cyber Verification Program](https://support.claude.com/en/articles/14604842-cyber-verification-program). Requires a Claude subscription and Claude Code v2.1.334 or later |
| `/add-dir <path>` | Add a working directory for file access. Type a partial path to see matching directory suggestions; press `Tab` to accept one. Most `.claude/` configuration [isn't discovered](https://code.claude.com/docs/en/permissions.md#additional-directories-grant-file-access-not-configuration) from the added directory. You can't add most [network paths](https://code.claude.com/docs/en/errors.md#working-directory-is-a-network-path), such as `\\server\share`. After a successful add, your [`DirectoryAdded` hooks](https://code.claude.com/docs/en/hooks#directoryadded) run. If you run `/add-dir` while Claude is responding, Claude's next tool call can access the directory once you confirm the add |
| `/advisor [model\|off]` | The advisor is deprecated and turns off starting in January 2027. Enable or disable the [advisor tool](https://code.claude.com/docs/en/advisor.md), which consults a second model for guidance at key moments during a task. Accepts `fable`, `opus`, `sonnet`, or a full model ID. `fable` requires [Fable access](https://code.claude.com/docs/en/advisor.md#choose-an-advisor-model) |
| `/agents` | Print a reminder to ask Claude to create or manage [subagents](https://code.claude.com/docs/en/sub-agents.md), or to edit `.claude/agents/` or `~/.claude/agents/` directly. On v2.1.197 and earlier, opens an interactive interface for creating and managing subagent configurations |
| `/artifact-capabilities` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Load the reference for the runtime capabilities a published [artifact](https://code.claude.com/docs/en/artifacts.md) can use, such as [calling your connectors](https://code.claude.com/docs/en/artifacts.md#pull-live-data-with-mcp-connectors) or [offering a file download](https://code.claude.com/docs/en/artifacts.md#offer-a-file-download), including which ones your account has. Offered in some sessions that have [artifacts](https://code.claude.com/docs/en/artifacts.md#availability) |
| `/artifact-diagramming` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Load diagramming guidance for Claude to follow in [artifacts](https://code.claude.com/docs/en/artifacts.md): when a diagram helps, what to draw, and how to write inline SVG that stays legible in light and dark themes. Offered in some sessions that have [artifacts](https://code.claude.com/docs/en/artifacts.md#availability). Requires Claude Code v2.1.221 or later |
| `/artifacts` | List the [artifacts](https://code.claude.com/docs/en/artifacts.md#find-an-artifact-again) you own or that are shared with you, then attach one to the session, open it in your browser, or copy its link. Available where [artifacts](https://code.claude.com/docs/en/artifacts.md#availability) are |
| `/auto-mode-setup` | [Draft `autoMode.environment` entries](https://code.claude.com/docs/en/auto-mode-config#generate-environment-entries) from your project and recent sessions, then review the draft and save it to your user settings. On a Pro, Max, Ultra, or Team plan, requires Claude Code v2.1.228 or later, or v2.1.233 or later on native Windows. On an Enterprise plan or with a Claude Console API key, requires v2.1.283 or later. If the command is missing, see [`/auto-mode-setup` returns "Unknown command"](https://code.claude.com/docs/en/auto-mode-config#auto-mode-setup-returns-unknown-command) |
| `/autocompact [auto\|<tokens>]` | Set the auto-compact window: how full the context window gets before Claude Code compacts automatically. Pass a size such as `500k`, or `auto` to return to the window tuned for your model. Claude Code saves the value to user settings and applies it to the current session. See [Set the auto-compact window](https://code.claude.com/docs/en/model-config.md#set-the-auto-compact-window) for accepted values and what overrides it. Without an argument, opens a dialog that shows the current window. Requires Claude Code v2.1.221 or later |
| `/autofix-pr [prompt]` | Spawn a [cloud session](https://code.claude.com/docs/en/claude-code-on-the-web.md#auto-fix-pull-requests) that watches the current branch's PR and pushes fixes when CI fails or reviewers leave comments. Detects the open PR from your checked-out branch with `gh pr view`; to watch a different PR, check out its branch first. By default the cloud session is told to fix every CI failure and review comment; pass a prompt to give it different instructions, for example `/autofix-pr only fix lint and type errors`. Requires the `gh` CLI and access to [cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web.md) |
| `/background [prompt]` | Detach the current session to run as a [background agent](https://code.claude.com/docs/en/agent-view.md) and free this terminal. Pass a prompt to send one more instruction before detaching. Monitor the session with `claude agents`. To copy the conversation into a new background session while this one keeps running, use `/fork`. While a `/ship` or `/steward` watch is on, see [Messages during a watch](https://code.claude.com/docs/en/ship-command-troubleshooting.md#messages-during-a-watch). Alias: `/bg` |
| `/batch <instruction>` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Orchestrate large-scale changes across a codebase in parallel. Researches the codebase, decomposes the work into 5 to 30 independent units, and presents a plan. Once approved, spawns one [background subagent](https://code.claude.com/docs/en/sub-agents.md#run-subagents-in-foreground-or-background) per unit in an isolated [worktree](https://code.claude.com/docs/en/worktrees.md). Each subagent implements its unit, runs tests, and opens a PR or reports what happened. Requires a git repository or a [`WorktreeCreate` hook](https://code.claude.com/docs/en/worktrees#non-git-version-control) that creates the worktrees. Outside a git repository, `/batch` requires Claude Code v2.1.281 or later. Example: `/batch migrate src/ from JavaScript to TypeScript` |
| `/big-bets [area or idea]` | Start a cloud session to find the [work that could make or save you the most money](https://code.claude.com/docs/en/claude-code-on-the-web.md#big-bets). Rolling out gradually, so check whether your `/` menu lists it. Requires Claude Code v2.1.354 or later |
| `/branch [name]` | Create a branch of the current conversation at this point, so you can try a different direction without losing the conversation as it stands. Switches you into the branch and preserves the original, which you can return to with `/resume`. To run a copy as a separate [background session](https://code.claude.com/docs/en/agent-view.md) instead of switching into it, use `/fork`; to hand a side task to a [subagent](https://code.claude.com/docs/en/sub-agents.md) that reports back into this conversation, use `/subtask` |
| `/btw [question]` | Ask a [side question](https://code.claude.com/docs/en/interactive-mode.md#side-questions-with-%2Fbtw) about the current session without adding to the conversation |
| `/buddy` | From December 15 through January 3 UTC, hatch or pick a [virtual pet](https://code.claude.com/docs/en/buddy) that sits beside the message box. Requires a Pro, Max, or Ultra plan. In the terminal, use Claude Code v2.1.347 or later and [fullscreen mode](https://code.claude.com/docs/en/fullscreen.md) |
| `/bug [report]` | Report a bug or share your conversation. You choose how much session history to include and confirm on a consent screen before anything is sent. When you're signed in to Anthropic on a first-party connection, the report goes to Anthropic; on a third-party provider, or without Anthropic credentials, Claude Code writes the report to a [local archive under `~/.claude/feedback-bundles/`](https://code.claude.com/docs/en/data-usage#telemetry-services) that you forward yourself. In the [VS Code extension](https://code.claude.com/docs/en/vs-code.md#use-the-prompt-box), `/bug` opens the extension's own feedback dialog instead; requires Claude Code v2.1.229 or later. When you run it while Claude is responding, Claude Code opens the dialog immediately. Before v2.1.232, Claude Code queued the command until the turn finished. Alias: `/share`. Before v2.1.212, `/bug` and `/share` were aliases of `/feedback` |
| `/cd <path>` | Move this session to a new working directory, keeping the conversation. Type a partial path to see matching directory suggestions; press `Tab` to accept one. For what Claude Code applies from the new directory as soon as you move, and how `/cd` differs from `/add-dir`, see [Move the session to another directory](https://code.claude.com/docs/en/permissions.md#move-the-session-to-another-directory) |
| `/changelog` | Browse and search the release notes for each version. Requires Claude Code v2.1.345 or later. Alias: `/release-notes` |
| `/chrome` | Configure [Claude in Chrome](https://code.claude.com/docs/en/chrome.md) settings |
| `/claude-api [migrate\|upgrade\|api-version\|managed-agents-onboard\|managed-agents-secure\|prompt-audit\|harness-audit\|cost-optimize\|latency-optimize\|build-eval\|hillclimb\|preserved-thinking-migration]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Load [Claude API](https://platform.claude.com/docs/en/api/overview) and [Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview) reference material for your project's language. For what each subcommand does and the version it requires, see [Work on Claude API projects](https://code.claude.com/docs/en/skills.md#work-on-claude-api-projects) |
| `/claude-approvals [what to change or explain]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Edit, explain, or tune a [Claude Approvals](https://code.claude.com/docs/en/approvals.md) policy file or classifier. Requires Claude Code v2.1.331 or later and [feature-flag fetching](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching) |
| `/claude-in-chrome [task]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Have Claude carry out a task in your browser, such as testing a page, filling a form, or reading console logs, through [Claude in Chrome](https://code.claude.com/docs/en/chrome.md). Available when Chrome integration is enabled for the session, for example with `claude --chrome`, or when Claude Code can offer to [install the extension](https://code.claude.com/docs/en/chrome.md#install-the-extension-when-claude-asks) |
| `/clear [name]` | Start a new conversation with empty context. Pass a name to label the previous conversation in the `/resume` picker. To free up context while continuing the same conversation, use `/compact` instead. Resume the previous conversation with `/resume`, or, in the same Claude Code process, restore it from [the rewind menu's previous-session entry](https://code.claude.com/docs/en/checkpointing.md#rewind-past-a-cleared-conversation). Aliases: `/reset`, `/new` |
| `/code-review [low\|medium\|high\|xhigh\|max\|ultra] [--fix] [--comment] [--include-nits] [--include-pre-existing] [--max-findings n\|all\|default] [pr#\|branch\|path]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Review the current diff, or a PR number, branch, or path you pass, for correctness bugs. Pass `--fix` to have Claude apply the findings, `--comment` to post them on the GitHub PR or GitLab merge request, or `ultra` to run a deep [cloud review](https://code.claude.com/docs/en/ultrareview.md). See [Review locally with `/code-review`](https://code.claude.com/docs/en/code-review-local) for the effort levels, the `--post` flag, version requirements, targeting, and how it relates to `/simplify`. Alias: `/review` |
| `/color [color\|default]` | Set the prompt bar color for the current session. Available colors: `red`, `blue`, `green`, `yellow`, `purple`, `orange`, `pink`, `cyan`. Use `default` to reset, or run with no argument to pick a random color. When [Remote Control](https://code.claude.com/docs/en/remote-control.md) is connected, the color syncs to claude.ai/code. Also available in non-interactive mode (`-p`) |
| `/compact [instructions]` | Free up context by summarizing the conversation so far. Optionally pass focus instructions for the summary. See [how compaction handles rules, skills, and memory files](https://code.claude.com/docs/en/context-window.md#what-survives-compaction) |
| `/config [key=value ...]` | Open the [Settings](https://code.claude.com/docs/en/settings.md) interface to adjust preferences. Pass `key=value` pairs to set a setting directly, for example `/config verbose=true`, `/config theme=dark`, or `/config model=sonnet`. That form also works in non-interactive mode (`-p`) and from the Claude mobile app via [Remote Control](https://code.claude.com/docs/en/remote-control.md). It can't turn on a setting that needs your confirmation in the panel, such as [`autoContinueAtUsageLimit`](https://code.claude.com/docs/en/interactive-mode#turn-automatic-continue-off). Run `/config --help` to list the keys it accepts. Alias: `/settings` |
| `/context [all]` | Visualize current context usage as a colored grid. Shows optimization suggestions for context-heavy tools, memory bloat, and capacity warnings. When the conversation exceeds the context window, the output includes a [warning](https://code.claude.com/docs/en/errors.md#context-exceeds-the-token-limit) showing how far over the limit you are and which command frees space. In [fullscreen mode](https://code.claude.com/docs/en/fullscreen.md), `/context` collapses the per-item breakdown to keep the grid visible. Pass `all` to expand it |
| `/copy [N]` | Copy the last assistant response to clipboard. Pass a number `N` to copy the Nth-latest response: `/copy 2` copies the second-to-last. When code blocks or blockquotes are present, shows an interactive picker to select individual blocks or the full response. Press `w` in the picker to write the selection to a file instead of the clipboard, which is useful over SSH |
| `/cost` | Alias for `/usage` |
| `/dataviz [request]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Design guidance for charts, graphs, and dashboards. Claude picks the chart form for the data, assigns color by role, validates the palette for colorblind safety and contrast with a bundled script, and applies mark, interaction, and accessibility rules. Uses a brand-neutral placeholder palette that you replace with your own |
| `/debug [description]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Enable debug logging for the current session and troubleshoot issues by reading the session debug log. Debug logging is off by default unless you started with `claude --debug`, so running `/debug` mid-session starts capturing logs from that point forward. Optionally describe the issue to focus the analysis |
| `/deep-research <question>` | **[Workflow](https://code.claude.com/docs/en/workflows.md#bundled-workflows).** Fan out web searches on a question, fetch and cross-check sources, and synthesize a cited report |
| `/design [brief]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Draft UI mockups, screen flows, landing pages, or posters as artboards on one canvas, published as a Claude Design [artifact](https://code.claude.com/docs/en/artifacts.md#draft-a-design-canvas), for example `/design a settings screen for a mobile banking app`. You edit the artboards in a desktop browser, and your edits save automatically. You can export each artboard as PNG or PDF. Requires Claude Code v2.1.265 or later, a session where [artifacts are available](https://code.claude.com/docs/en/artifacts.md#availability), and an account where the [Design template is available](https://code.claude.com/docs/en/artifacts.md#start-from-a-slides-design-or-docs-template); if your organization has turned that template off, `/design` doesn't draft designs. Available on the Anthropic API. On Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry, and Claude Platform on AWS, artifacts aren't available, so the command is unavailable there |
| `/design consent`, `/design revoke`, `/design-login` | Removed in v2.1.349, because standalone Claude Design at claude.ai/design has closed. [`/design-sync`](https://code.claude.com/docs/en/artifacts#move-a-design-system-from-standalone-claude-design) no longer needs them. On earlier versions, run `/design-login` if `/design-sync` asks for it |
| `/design-sync [hint]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Publish your repo's React design system to claude.ai as a [Design System artifact](https://code.claude.com/docs/en/artifacts.md#sync-a-design-system-from-your-repository). Optionally name the design system, for example `/design-sync Acme DS`. Publishing an artifact requires Claude Code v2.1.329 or later and a session that [meets the requirements](https://code.claude.com/docs/en/artifacts.md#design-sync-requirements). Otherwise, the sync stops. The command is unavailable on [third-party providers](https://code.claude.com/docs/en/third-party-integrations.md) and through a [Claude apps gateway](https://code.claude.com/docs/en/claude-apps-gateway#availability-and-limitations) |
| `/desktop` | Continue the current session in the Claude Code Desktop app. See the [`/desktop` requirements](https://code.claude.com/docs/en/desktop#coming-from-the-cli) for supported platforms, sign-ins, and their minimum versions. Alias: `/app` |
| `/diff` | Review the changes in your working tree, including the edits Claude has made so far. See [Review changes with /diff](https://code.claude.com/docs/en/interactive-mode.md#review-changes-with-%2Fdiff) |
| `/doctor [prompt-audit [path]]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Run a setup checkup that diagnoses installation, settings, extension, and `CLAUDE.md` problems and proposes fixes that Claude applies after you confirm. For what the checkup covers, or to audit your instructions with `prompt-audit` instead, see [Check your setup with `/doctor`](https://code.claude.com/docs/en/skills#check-your-setup-with-/doctor). The `prompt-audit` subcommand requires Claude Code v2.1.283 or later. Alias: `/checkup` |
| `/effort [level\|auto\|status\|ultracode [on\|off]]` | Set the [effort level](https://code.claude.com/docs/en/model-config.md#adjust-effort-level): `low` to `xhigh`, `max`, or `auto`; `status` prints it. `ultracode` or `ultracode on` turns [ultracode](https://code.claude.com/docs/en/workflows.md#let-claude-decide-with-ultracode) on for the session, and `ultracode off` turns it off; the [`ultracode`](https://code.claude.com/docs/en/settings-reference#ultracode) key persists. `max` is session-only. The `on` and `off` arguments require Claude Code v2.1.284 or later. If you run `/effort` while Claude is working, see [when the new level starts](https://code.claude.com/docs/en/model-config.md#when-a-new-effort-level-starts). Works in `-p` on v2.1.205 or later |
| `/eval-builder [question]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** [Test `/code-review`](https://code.claude.com/docs/en/eval-builder) on your repository's past bugs and tune `REVIEW.md` from the results, or [test a Claude Approvals custom classifier](https://code.claude.com/docs/en/eval-builder.md#test-a-claude-approvals-classifier). Requires a Claude subscription sign-in, Claude Code v2.1.346 or later, and [feature-flag fetching](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching) |
| `/exit` | Exit the CLI. In an attached [background session](https://code.claude.com/docs/en/agent-view.md#attach-to-a-session), this detaches and the session keeps running. Alias: `/quit` |
| `/export [filename]` | Export the current conversation as plain text. With a filename, writes directly to that file, and on v2.1.327 or later refuses one that already exists. Without, opens a dialog to copy to clipboard or save to a file |
| `/fast [on\|off]` | Toggle [fast mode](https://code.claude.com/docs/en/fast-mode.md) on or off. Run it while Claude is responding and Claude Code toggles fast mode without waiting for the turn to end, though the running turn finishes at its original speed. Before v2.1.242, Claude Code decided from a feature flag it fetched from Anthropic whether to run the command mid-turn or queue it until the turn finished, and always queued it in a session that doesn't [fetch feature flags](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching). Availability in non-interactive mode with `-p` is limited; see [Toggle fast mode](https://code.claude.com/docs/en/fast-mode.md#toggle-fast-mode) |
| `/feedback [report]` | Send product feedback about Claude Code. Opens the same dialog as [`/bug`](#all-commands), with the same consent step, sending rules, and mid-turn behavior. For feedback drafts that Claude saved earlier, see [SendFeedback tool behavior](https://code.claude.com/docs/en/tools-reference.md#sendfeedback-tool-behavior) |
| `/fewer-permission-prompts` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Scan your transcripts for common read-only Bash and MCP tool calls, then add a prioritized allowlist to project `.claude/settings.json` to reduce permission prompts |
| `/focus` | Toggle the focus view, which shows only your last prompt, a one-line tool-call summary with edit diffstats, and the final response. In the terminal, `/focus` requires [fullscreen rendering](https://code.claude.com/docs/en/fullscreen.md) and stays in effect across sessions; set [`viewMode`](https://code.claude.com/docs/en/settings-reference#viewmode) in settings to override it. From a Remote Control client, `/focus` [lasts for the current session only](https://code.claude.com/docs/en/remote-control.md#limitations) and requires Claude Code v2.1.281 or later |
| `/fork [prompt]` | [Copy the current conversation](https://code.claude.com/docs/en/agent-view.md#copy-the-session-with-%2Ffork) into a new background session and keep working here. Pass a prompt and the copy starts working on it immediately; without one it waits in agent view for its first prompt. Except when the copy [edits in place](https://code.claude.com/docs/en/agent-view.md#how-file-edits-are-isolated), Claude Code instructs it to create a worktree of its own before making code changes; the isolation instruction requires Claude Code v2.1.221 or later. To hand a side task to a subagent whose result comes back into this conversation, use `/subtask`; to switch into a copy yourself, use `/branch`. When [agent view is turned off](https://code.claude.com/docs/en/agent-view.md#turn-off-agent-view), `/fork` starts a [forked subagent](https://code.claude.com/docs/en/sub-agents.md#fork-the-current-conversation) instead |
| `/goal [condition\|clear]` | Set a [goal](https://code.claude.com/docs/en/goal.md): Claude keeps working across turns until the condition is met or the goal [clears for another reason](https://code.claude.com/docs/en/goal.md#how-evaluation-works). With no argument, shows the current or most recently met goal. `clear`, `stop`, `off`, `reset`, `none`, or `cancel` removes an active goal early |
| `/heapdump` | Write a JavaScript heap snapshot and a memory breakdown to `~/Desktop`, or your home directory on Linux without a Desktop folder, for diagnosing high memory usage. Attach only the `-diagnostics.json` file when reporting a memory issue; the `.heapsnapshot` contains your full conversation and credentials, so don't share it. [Hidden from the command menu](#how-the-command-menu-matches-what-you-type); type it in full. See [what to do with the output](https://code.claude.com/docs/en/troubleshooting.md#high-cpu-or-memory-usage) |
| `/help` | Show help and available commands |
| `/hooks` | View [hook](https://code.claude.com/docs/en/hooks.md#the-%2Fhooks-menu) configurations |
| `/ide` | Manage IDE integrations and show status |
| `/import [codex\|gemini\|cursor] [--dry-run] [--yes]` | Bring configuration from OpenAI Codex, Google Gemini CLI, or Cursor on your machine into Claude Code, including instruction files, MCP servers, commands, subagents, and skills. In [non-interactive mode](https://code.claude.com/docs/en/headless.md) with `-p`, `/import` lists what it found and gives you the command that confirms the import. Add `--dry-run` to preview without writing anything, or `--yes` to skip the interactive picker. Not available on Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry, or Claude Platform on AWS, or through a [Claude apps gateway](https://code.claude.com/docs/en/claude-apps-gateway#availability-and-limitations). Also unavailable when you turn off [feature-flag fetching](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching). Importing from Cursor requires v2.1.265 or later |
| `/init` | Initialize project with a `CLAUDE.md` guide. Set `CLAUDE_CODE_NEW_INIT=1` for an interactive flow that also walks through skills, hooks, and personal memory files. If `/init` finds OpenAI Codex or Google Gemini CLI configuration, it offers to carry it over with `/import` |
| `/insights` | Generate an HTML report analyzing your recent sessions on this machine: which projects you work in, how you use Claude Code, where things go wrong, and features to try. Not available in [cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web.md). See [Analyze your usage patterns](https://code.claude.com/docs/en/costs.md#analyze-your-usage-patterns) for the report location, retention, and cost |
| `/install-github-app` | Install the Claude GitHub App for a repository, with an optional step to set up [GitHub Actions](https://code.claude.com/docs/en/github-actions.md) workflows and secrets. Walks you through selecting a repo and configuring the integration. Works only with github.com repositories. When your repository's git remote is on gitlab.com or bitbucket.org, the command prints a notice and exits instead of starting setup. To run Claude Code from GitLab pipelines, see [GitLab CI/CD](https://code.claude.com/docs/en/gitlab-ci-cd.md) |
| `/install-slack-app` | Install the Claude Slack app. Opens a browser to complete the OAuth flow |
| `/keybindings` | Open your [keyboard shortcuts](https://code.claude.com/docs/en/keybindings.md) file |
| `/list-agents` | List the subagents, [agent team](https://code.claude.com/docs/en/agent-teams.md) teammates, and other Claude Code sessions Claude can message, with the name to use for each. See [cross-session messaging](https://code.claude.com/docs/en/cross-session-messaging.md). Also available as `/peers`. Teammate rows and the first line showing this session's own name require v2.1.239 or later. Available only in sessions where [cross-session messaging is enabled](https://code.claude.com/docs/en/cross-session-messaging.md#availability) |
| `/login` | Sign in to your Anthropic account |
| `/logout` | Sign out from your Anthropic account |
| `/loop [interval] [prompt]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Run a prompt repeatedly while the session stays open. Omit the interval and Claude [self-paces between iterations](https://code.claude.com/docs/en/scheduled-tasks.md#let-claude-choose-the-interval). Omit the prompt and Claude runs the [built-in maintenance prompt](https://code.claude.com/docs/en/scheduled-tasks.md#run-the-built-in-maintenance-prompt) or your [`loop.md`](https://code.claude.com/docs/en/scheduled-tasks#customize-the-default-prompt-with-loop-md). Example: `/loop 5m check if the deploy finished`. See [Run prompts on a schedule](https://code.claude.com/docs/en/scheduled-tasks.md). Alias: `/proactive` |
| `/mcp [(reconnect\|enable\|disable) (<server>\|all)]` | Manage MCP server connections and OAuth authentication. Run with no argument to open the interactive list, or pass `reconnect`, `enable`, or `disable` with a server name or `all` to change connection state without opening it. `reconnect all` [retries every server that failed or needs authentication](https://code.claude.com/docs/en/mcp.md#retry-failed-servers-yourself). In non-interactive mode (`-p`), `/mcp` with no argument prints a text summary of server status |
| `/memory` | Edit `CLAUDE.md` files, enable or disable [auto memory](https://code.claude.com/docs/en/memory.md#auto-memory), and view auto memory entries |
| `/mobile` | Show QR code to download the Claude mobile app. Aliases: `/ios`, `/android` |
| `/model [model]` | Switch the AI model and save it as your default for new sessions. For models that support it, use left/right arrows to [adjust effort level](https://code.claude.com/docs/en/model-config.md#adjust-effort-level). With no argument, opens a picker; press `s` on a row to switch for the current session only. See [when the new model starts](https://code.claude.com/docs/en/interactive-mode.md#when-claude-code-sends-what-you-queued). Before v2.1.242, it could wait. With `-p`, pass a model argument, which isn't saved as your default; requires v2.1.205 or later |
| `/motion [brief]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Make a new animation from your brief as a [Claude Motion](https://support.claude.com/en/articles/17454997-get-started-with-claude-motion) artifact, for example `/motion an explainer of how our deploy pipeline works`. Available in local sessions in the [Desktop app](https://code.claude.com/docs/en/desktop.md) and in Anthropic-hosted [cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web.md), not in the terminal or IDE extensions. Requires Claude Code v2.1.323 or later and a Team or Enterprise account where the [Motion template is available](https://code.claude.com/docs/en/artifacts.md#start-from-a-slides-design-or-docs-template) |
| `/notifications` | List this session's notifications, such as an expiring login or an MCP server that needs sign-in. Rolling out gradually, so check whether your `/` menu lists it. Requires Claude Code v2.1.348 or later |
| `/output-style [style]` | List [output styles](https://code.claude.com/docs/en/output-styles.md) or switch to one, for example `/output-style concise`. See [Change your output style](https://code.claude.com/docs/en/output-styles.md#change-your-output-style). Requires Claude Code v2.1.269 or later |
| `/passes` | Share a free week of Claude Code with friends. Only visible if your account is eligible |
| `/permissions` | Manage allow, ask, and deny rules for tool permissions. Opens an interactive dialog where you can view rules by scope, add or remove rules, manage working directories, and review [recent auto mode denials](https://code.claude.com/docs/en/auto-mode-config.md#review-denials). You can also view and edit [auto mode classifier rules](https://code.claude.com/docs/en/auto-mode-config.md#edit-rules-from-permissions) from the dialog's **Auto mode** tab. In the desktop app, edit your [settings files](https://code.claude.com/docs/en/auto-mode-config.md#where-the-classifier-reads-configuration) instead. Alias: `/allowed-tools` |
| `/plan [open\|description]` | Have Claude write a plan before it starts the work, in [plan mode](https://code.claude.com/docs/en/permission-modes.md#analyze-before-you-edit-with-plan-mode) or [a sidebar](https://code.claude.com/docs/en/permission-modes.md#plan-in-a-sidebar). Pass an optional description to start with that task, for example `/plan fix the auth bug`. To open the session's plan in the sidebar or your editor, run `/plan open` in a local terminal session. When `/plan open` uses your editor, Claude Code also turns on plan mode |
| `/plugin [subcommand]` | Manage Claude Code [plugins](https://code.claude.com/docs/en/plugins/overview.md). Run with no argument to open the plugin menu, or pass a subcommand such as `list`, `install`, `enable`, or `disable` to act directly. Claude Code can activate a plugin during the install; the [install summary](https://code.claude.com/docs/en/plugins/install.md#install-a-plugin) tells you whether it did or whether to run `/reload-plugins` |
| `/plugin-authoring` | Load the reference Claude works from to [write a mod](https://code.claude.com/docs/en/plugins/mods/create.md#ask-claude-for-a-mod). Claude can load it on its own when you ask for a mod. This is a skill from a [built-in plugin](https://code.claude.com/docs/en/plugins/mods/overview.md#mods-built-into-claude-code), which you can turn off in `/plugin`. Requires Claude Code v2.1.287 or later |
| `/powerup` | Discover Claude Code features through quick interactive lessons with animated demos |
| `/pr-comments [PR]` | Removed in v2.1.91. Ask Claude directly to view pull request comments instead. On earlier versions, fetches and displays comments from a GitHub pull request; automatically detects the PR for the current branch, or pass a PR URL or number. Requires the `gh` CLI |
| `/privacy-settings` | View and update your privacy settings or get a link to them on claude.ai. Only available for Pro, Max, and Ultra plan subscribers |
| `/project [id\|address\|clear] [--save]` | Set the claude.ai Project for this session's usage reports. Requires Claude Code v2.1.345 or later and [feature-flag fetching](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching). Available on Enterprise plans, depending on your organization's [data and compliance setup](https://support.claude.com/en/articles/18251257-track-spend-by-cost-code-with-project-tags). See [Set the claude.ai Project for a session](https://code.claude.com/docs/en/settings-reference.md#set-the-claude-ai-project-for-a-session) |
| `/radio` | Open Claude FM lo-fi radio in your browser. Prints the stream URL when no browser is available |
| `/rate-limit-options` | Show ways to keep working when a claude.ai usage limit blocks a r

[The verbatim page text stops here, 39947 of 61866 characters in; re-fetching this URL returns the same split. What follows is a model-extracted summary, for your request, of the remaining 21919 characters.]
**1. `/share`:** Not on this page. The visible table is alphabetical, and `/share` would fall between `/setup-vertex` and `/ship`, where there is no entry.

**2. `/export`:** The visible content has no `/export` entry, so I can't quote a description. The page begins mid-row (`equest: wait and continue automatically...`), so the top of the command table is missing. Alphabetically, `/export` would appear in that missing section, so I can't confirm whether it exists.

**3. Share links for local sessions:** No entry on the page creates a share link for a local session. The closest match is `/team-onboarding`, which generates an onboarding guide, not a session share. Its description says: "For claude.ai subscribers on Team and Enterprise plans, it can also return a share link" and the link opens the guide for teammates, not your session.

Related sharing, remote, or web-session entries:

- **`/remote-control`** (alias `/rc`): "Make this session available for Remote Control from claude.ai." Requires a claude.ai subscription. This gives remote access to the session but doesn't create a share link.
- **`/teleport`** (alias `/tp`): "Pull a cloud session into this terminal." Requires a claude.ai subscription. This moves a cloud session to the terminal.
- **`/remote-env`**: "Choose the default cloud environment for cloud sessions you start from the CLI"
- **`/web-setup`**: "Connect your GitHub account for cloud sessions using your local `gh` CLI credentials"
- **`/schedule`** (alias `/routines`): "Create, update, list, or run cloud scheduled tasks"

**Not read:** The first part of the command table is cut off, so I couldn't check entries that would appear there, including `/export`. I only read the text on the page and didn't open any of the linked documentation.
</fetched-web-content>
```

---

### 14. Claude

*2026-12-26 23:38:57 IST · saved record 30 · model claude-haiku-5-5*

<!-- noreasoning line=30 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 15. Claude

*2026-12-26 23:38:58 IST · saved record 31 · model claude-haiku-5-5*

Tool call: **WebFetch** · call `[TOOL CALL 1104]`

`prompt`:

<!-- copy line=31 part=0 field="input:prompt" bytes=697 fenced=1 -->
```text
This page is about sharing Claude Code cloud or Remote Control sessions. Answer from the page with short verbatim quotes (under 125 characters each) and give the exact wording for: (1) how a session is shared, step by step, including the menu or button names; (2) what visibility or access options exist, and whether they differ by plan (Pro, Max, Team, Enterprise). Quote any plan-specific sentence; (3) whether a person who opens a shared link must be signed in to claude.ai, and what they can see or do (read only, steer, fork, see later messages, tool output); (4) how sharing is stopped; (5) any Claude Code version requirement. If any part of the page was not read, say so and say what part.
```

<!-- copy line=31 part=0 field="input-rest" bytes=60 fenced=1 -->
```json
{
 "url": "https://code.claude.com/docs/en/share-sessions"
}
```

---

### 16. Tool result

*2026-12-26 23:38:58 IST · saved record 32*

Tool: **WebFetch** · call `[TOOL CALL 1104]`

<!-- copy line=32 part=0.0 field="result" bytes=9153 fenced=1 -->
```text
Fetched https://code.claude.com/docs/en/share-sessions (HTTP 200 OK, text/markdown, 9006 characters).
<fetched-web-content>
---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://code.claude.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

> ## Documentation Index
> Fetch the complete documentation index at: https://code.claude.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Share a cloud or Remote Control session

> Check what recipients of a shared Claude Code session can read, choose who can open the link, and stop sharing.

You can share a [cloud session](https://code.claude.com/docs/en/claude-code-on-the-web.md) or a [Remote Control](https://code.claude.com/docs/en/remote-control.md) session with a link so that other people can read the conversation.

> [!NOTE]
>
> To share a claude.ai chat, see [Share and unshare chats](https://support.claude.com/en/articles/10593882-share-and-unshare-chats).

## What recipients see

When you share a cloud or Remote Control session, recipients see the conversation so far, with Claude's tool calls and their results, including content such as:

* **Messages**: your prompts, images you added, the names of files you attached, and Claude's replies and thinking
* **Code and commands**: file contents that Claude read, wrote, or edited, and commands that you or Claude ran, with their output
* **Credentials**: keys or tokens that appear in a message, a file, or command output
* **Other repositories**: results of Claude's GitHub searches, which can include private repositories that recipients can't open
* **Connector results**: what a [connector](https://code.claude.com/docs/en/mcp.md#use-mcp-servers-from-claude-ai) returned, such as emails, documents, and Slack messages
* **Web content**: pages that Claude read and screenshots it took
* **Your setup**: names of connectors Claude used, and names and descriptions of any connectors, [skills](https://code.claude.com/docs/en/skills.md), and [plugins](https://code.claude.com/docs/en/plugins/overview.md) it looked up

Your display name appears on the shared session. On a Max, Ultra, or Pro plan, you can [hide it](#share-from-a-max-or-pro-account).

Recipients also see messages added to the session after you shared, until you [stop sharing](#stop-sharing-a-session).

### What recipients see in a Remote Control session

When you share a Remote Control session, recipients can also see:

* The contents of files Claude read on your computer during the session, including files outside the folder you started the session in
* Text and screenshots of pages Claude opened during the session through the [Claude in Chrome extension](https://code.claude.com/docs/en/chrome.md), including sites where you're signed in

## Share a session

[Check the session](#check-a-session-before-you-share) first. Then select **Share** at the top of the session, choose **Team** or **Public**, whichever your plan offers, select **Copy link**, and send the link.

### Check a session before you share

Read the conversation, expand the tool calls, and look for the content listed in [What recipients see](#what-recipients-see). If the conversation holds something recipients shouldn't see, keep the session **Private**.

The server [blocks sharing in some cases](#unshareable-sessions), but a session it lets you share can hold sensitive content.

### Share from an Enterprise or Team account

On Enterprise and Team plans, other members of your claude.ai organization may be able to open a session you share:

* **Visibility options**: **Private** and **Team**
* **Repository access**: to open a cloud session you shared, recipients need access to each of its private repositories through their [connected GitHub account](https://code.claude.com/docs/en/web-quickstart.md#connect-github). Members without repository access may be able to open a Remote Control session's link.

### Share from a Max, Ultra, or Pro account

On Max, Ultra, and Pro plans, anyone who has the link and is signed in to claude.ai may be able to open a session you share:

* **Visibility options**: **Private** and **Public**
* **Repository access**: the **Require repository access to view your shared sessions** toggle is off by default. Turn it on to limit the cloud sessions you share to recipients with access to each session's private repositories. People without repository access may be able to open a Remote Control session's link.

To turn on that toggle or turn off the **Show your name** toggle, go to [**Settings > Privacy**](https://claude.ai/settings/data-privacy-controls) on claude.ai and click **Manage** next to **Shared Code sessions**.

## Stop sharing a session

To stop sharing a session you shared, set its visibility back to **Private**. Do this before you move on from a session or an organization, because the link keeps working after you:

* Archive the session
* Turn off Remote Control or close your terminal
* Leave or are removed from the organization, for a link you shared as **Team**

For what ends a link without you setting it to **Private**, see [Links that stop opening](#links-that-stop-opening).

## Troubleshoot sharing

You can't share a session when your organization has turned sharing off or the server refuses that session. A link can also stop opening after you share it.

### Sharing is turned off for your organization

If **Share** is dimmed with "Sharing is disabled by your organization.", ask an [Owner](https://code.claude.com/docs/en/server-managed-settings.md#access-control) to turn on **Share cloud sessions** in [**Organization settings > Data and privacy**](https://claude.ai/admin-settings/data-privacy-controls). You need this setting on to share Remote Control sessions too.

Under some compliance configurations, you can't share sessions even with the setting on.

### Sessions you can't share

You can't share some sessions because they may hold content that recipients shouldn't see. If sharing fails with a message such as "This session can't be shared.", trying again doesn't help.

For example, on Enterprise and Team plans, you can't share a cloud session that uses [uploaded code](https://code.claude.com/docs/en/claude-code-on-the-web.md#send-local-repositories-without-github), because there's no way to check who's allowed to see that code. To share work on that code, start a new session whose repository is on github.com and wasn't uploaded.

### Links that stop opening

If recipients can't open a link, check for these causes:

* **Visibility**: the session is **Private**, or the recipient isn't signed in to claude.ai or is outside your organization on a **Team** link. Check [who can open the link](#share-a-session).
* **Repository access**: the link [requires repository access](#share-a-session), and the recipient's GitHub account can't read the repository. Ask them to [connect an account](https://code.claude.com/docs/en/web-quickstart.md#connect-github) that can.
* **Uploaded or non-GitHub code**: the link requires repository access, and the code was [uploaded](https://code.claude.com/docs/en/claude-code-on-the-web.md#send-local-repositories-without-github) or is on a Git host such as GitLab or Bitbucket. Share from a session whose repository is on github.com and wasn't uploaded.
* **Invalid link**: the share link may not match the address in your browser, and a **Public** link changes when you stop sharing and share again. Copy the current link from **Share** and send it.
* **Organization setting**: [**Share cloud sessions** is off](#sharing-is-turned-off-for-your-organization) for the organization. Ask an Owner to turn it back on.
* **Upgraded plan**: you shared a **Public** link, then upgraded your plan to Team or Enterprise. The link follows the rules for [Enterprise and Team accounts](#share-from-an-enterprise-or-team-account).
* **Downgraded plan**: you shared a **Public** link, then moved to the Free plan. [Upgrade](https://claude.ai/upgrade) to a Max, Ultra, or Pro plan, and the same link opens with no further step.

You can't restore the link in these cases:

* The session was deleted
* The session became [one you can't share](#unshareable-sessions)
* You shared a **Public** link, then [moved your personal account](https://support.claude.com/en/articles/9267400-move-your-personal-claude-account-to-a-team-or-enterprise-organization) into an existing organization
* Anthropic turned off the link, for example after an abuse or copyright review. The session shows as **Private**, and sharing it again fails with "Couldn't share this session. Try again."

## Related resources

* [Use Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web.md): archive, delete, and move cloud sessions
* [Remote Control](https://code.claude.com/docs/en/remote-control.md): continue a local session from another device

</fetched-web-content>
```

---

### 17. Claude

*2026-12-26 23:38:59 IST · saved record 33 · model claude-haiku-5-5*

Tool call: **WebFetch** · call `[TOOL CALL 1105]`

`prompt`:

<!-- copy line=33 part=0 field="input:prompt" bytes=302 fenced=1 -->
```text
Continue reading this page. Quote verbatim (under 125 characters each) any sentence about sharing a session, share links, viewers, visibility, who can open a session, or signing in to view. Also list the section headings you see in this portion. Say clearly if this portion contains nothing on sharing.
```

<!-- copy line=33 part=0 field="input-rest" bytes=86 fenced=1 -->
```json
{
 "url": "https://code.claude.com/docs/en/claude-code-on-the-web",
 "offset": 39933
}
```

---

### 18. Tool result

*2026-12-26 23:38:59 IST · saved record 34*

Tool: **WebFetch** · call `[TOOL CALL 1105]`

<!-- copy line=34 part=0.0 field="result" bytes=13719 fenced=1 -->
```text
Fetched https://code.claude.com/docs/en/claude-code-on-the-web (HTTP 200 OK, text/markdown, 53466 characters, shown from character 39933).
<fetched-web-content>
//code.claude.com/docs/en/artifacts.md). Claude might use your [connectors](https://code.claude.com/docs/en/mcp.md#how-connectors-reach-claude-code). An Enterprise [retention policy](https://code.claude.com/docs/en/artifacts.md#set-a-retention-policy) can delete the artifact. The policy [generally doesn't apply](https://support.claude.com/en/articles/10440198-custom-data-retention-controls-for-enterprise-plans) to the cloud session.

Where `/big-bets` is available on Team and Enterprise, an [Owner](https://code.claude.com/docs/en/server-managed-settings.md#access-control) turns it on or off with the **Big bets** toggle at [**Organization settings > Claude Code**](https://claude.ai/admin-settings/claude-code). The toggle is off by default on Enterprise. If [custom roles](https://support.claude.com/en/articles/13930452) govern your access, you also need a role with the **Big bets** permission.

> [!NOTE]
>
> While the [**Allow self-hosted environments** setting](https://code.claude.com/docs/en/self-hosted-environments#availability-and-limitations) is on for your organization, a run that needs to upload your repository stops with `Your organization doesn’t allow this upload`. To avoid the upload, push the repository to github.com and install the [Claude GitHub App](#github-authentication-options) on it.

## Security and isolation

By default, a cloud session runs its shell commands and file edits in an isolated, Anthropic-managed VM. Sessions your organization routes to a [self-hosted environment](https://code.claude.com/docs/en/self-hosted-environments) run on your own infrastructure instead, where isolation and network egress are your deployment's responsibility.

* **Network access controls**: in Anthropic-hosted environments, network access from the session's VM is limited by default and can be disabled. See [Network access](https://code.claude.com/docs/en/cloud-environments.md#network-access) for the access levels, the [default allowed domains](https://code.claude.com/docs/en/cloud-environments.md#default-allowed-domains), and the traffic that doesn't go through the allowlist. With network access disabled, Claude Code can still communicate with the Anthropic API, which may allow data to exit the VM.
* **Credential protection**: in Anthropic-hosted environments, git credentials and signing keys stay outside the sandbox, and a proxy authenticates on the session's behalf with scoped credentials. In a self-hosted environment, your deployment supplies git credentials; see [Configure git](https://code.claude.com/docs/en/self-hosted-environments-deploy.md#configure-git)
* **Network secrets**: in Anthropic-hosted environments, keys you [add to a cloud environment](https://code.claude.com/docs/en/cloud-environments.md#add-network-secrets) are stored outside the sandbox and attached to matching requests after those requests leave the session. A self-hosted environment doesn't have network secrets

## Troubleshooting

For runtime API errors that appear in the conversation such as `API Error: 500`, `529 Overloaded`, `429`, or `Prompt is too long`, see the [Error reference](https://code.claude.com/docs/en/errors.md).

### Session creation failed

If a new session fails to start with `Session creation failed` or stalls at provisioning, Claude Code could not allocate a VM for the session.

* Check [status.claude.com](https://status.claude.com) for cloud session incidents
* Retry after a minute, as capacity is provisioned on demand
* Confirm your GitHub connection can reach the repository by following [No repositories appear after connecting GitHub](https://code.claude.com/docs/en/web-quickstart.md#no-repositories-appear-after-connecting-github)

### Your new session couldn't start

Your prompt is back in the box you sent it from.

* **Connection lost**: check your internet connection and any VPN or proxy you use, then send your prompt again
* **Server error**: wait a moment, then send your prompt again. If the notice reappears, check [status.claude.com](https://status.claude.com)

### Can't rewind to this message

**Rewind to here** fails with this error on any message except the newest when your session runs on a [self-hosted runner](https://code.claude.com/docs/en/self-hosted-environments) with Claude Code before v2.1.246. Ask whoever runs your organization's runners to [upgrade them](https://code.claude.com/docs/en/self-hosted-environments-deploy.md#pin-the-version).

### Unable to get organization UUID

`claude --cloud` and `claude --teleport` require sign-in with a claude.ai account. If you authenticate with an API key or a Console sign-in instead, or your stored account details are stale, you see a message such as:

* `Unable to get organization UUID`
* ``Cloud sessions need a claude.ai sign-in. Run `claude auth login` (or /login in a local session), then try again.``
* ``Cloud sessions aren't available with this Console sign-in. They need a claude.ai sign-in. Run `claude auth login` (or /login in a local session), then try again.``
* `Couldn't load cloud sessions` in the session picker, when you run `claude --teleport` without a session ID. Before v2.1.328, it read `Couldn't load Claude Code sessions` or `Error loading Claude Code sessions`

Run [`claude auth login`](https://code.claude.com/docs/en/cli-reference#cli-commands) in your shell to sign in with your claude.ai account, then retry the command. Inside a running session, `/login` does the same. If the error names your provider instead, see the [error table](#errors-when-sending-to-a-cloud-session): cloud sessions aren't available through third-party providers.

### Branch is not on GitHub

When `claude --cloud` prints a line starting with `Branch <name> is not on GitHub`, the cloud session still starts, but not from your branch. The line names where the session starts instead: a pushed commit from your branch's history, or the repository's default branch. Commits that exist only on your machine and uncommitted changes aren't in the session.

You see this line when, for example, you never pushed the branch, or GitHub deleted it after its pull request merged. If the starting point the line names has what your task needs, use the session as it is. Otherwise, push the branch and start a new session so that it clones your branch.

### Remote Control session expired or access denied

`--teleport` connects through the same Remote Control session infrastructure that cloud sessions use, so authentication and session-expiry errors surface with Remote Control wording. You may see `Remote Control session expired` or `Access denied`. The connection token is short-lived and scoped to your account.

* Run `/login` locally to refresh your credentials, then reconnect
* Confirm you are signed in to the same account that owns the session
* If you see `Remote Control may not be available for this organization`, an Owner has not enabled cloud sessions for your organization

### Errors when sending to a cloud session

These errors come from running `claude` with [`--cloud <session-id>`](#send-follow-ups-from-the-cli), with or without `-p`. The CLI prefixes errors with `Error: `. A failed delivery is wrapped as `failed to send message to cloud session <id>: <reason>`.

| Message | What it means |
| - | - |
| `Cloud sessions aren't available with <provider>.` | Claude Code is configured for a third-party provider. The message names the provider with the label your configuration uses, such as `Amazon Bedrock` or `Google Vertex AI`. Remove that provider's configuration, for example by unsetting `CLAUDE_CODE_USE_BEDROCK`, and sign in with an Anthropic account (`claude auth login`). |
| `Cloud sessions are disabled by your organization's policy. Contact your organization admin to enable them.` | Your organization's `allow_remote_sessions` policy is off; see [Cloud sessions are disabled by your organization's policy](https://code.claude.com/docs/en/errors.md#cloud-sessions-are-disabled-by-your-organizations-policy). If the message instead names a credential this session is using, see [Cloud sessions use your claude.ai login](https://code.claude.com/docs/en/errors.md#cloud-sessions-use-your-claude-ai-login). |
| `Couldn't verify your organization's policy for cloud sessions. Check your network connection and try again.` | Claude Code hasn't finished loading your organization's policy, so it refuses the send rather than assume cloud sessions are allowed. Check your network connection and retry. |
| `Cloud sessions aren't available:` followed by a cause | Loading your organization's policy failed, and the rest of the message says how. Act on the cause it names; see [Couldn't verify your organization's policy for cloud sessions](https://code.claude.com/docs/en/errors.md#couldnt-verify-your-organizations-policy-for-cloud-sessions). |
| `Attaching to an existing cloud session is not enabled for your account.` | You ran `--cloud <session-id>` without `-p`. Send the message with `claude -p "your message" --cloud <session-id>`. |
| `Session not found: <id>` | The ID or URL doesn't match a session you can access. Check it against the session's claude.ai/code URL. |
| `cloud session <id> is archived and cannot accept new messages` | The session has been archived. Start a new session instead. |
| `--fork-session can't fork a cloud session, so nothing was opened or sent.` | To message the existing cloud session, run `claude -p "your message" --cloud <session-id>` without `--fork-session`. |

### Environment expired

In an Anthropic-hosted environment, a session's VM [pauses](https://code.claude.com/docs/en/cloud-environments.md#time-limits) after a period of inactivity and can later be reclaimed. A session counts as inactive while it waits for you to approve an [MCP connector](https://code.claude.com/docs/en/cloud-environments.md#network-access) tool call or to sign in to an MCP server. The session can expire during that wait.

If the VM was reclaimed, reopen the session from [claude.ai/code](https://claude.ai/code) to provision a fresh VM:

* **Restored**: your conversation history, and tracking of [MCP tasks](https://code.claude.com/docs/en/mcp.md#mcp-task-results-in-the-cloud) still running on a connector
* **Not restored**: other background work that was still running or pending, and files that were only on the reclaimed VM, including:
  * **Shell commands**: Claude Code tells Claude which commands stopped. Ask Claude to rerun the ones you still need.
  * **Subagents**: Claude Code tells Claude which subagents stopped, and which of those can be [resumed](https://code.claude.com/docs/en/sub-agents.md#resume-subagents) instead of started over. Ask Claude to continue their work.
  * **Session-scoped scheduled tasks**: Ask Claude to [schedule the tasks](https://code.claude.com/docs/en/scheduled-tasks.md) again, or rerun your earlier `/loop` command.
  * **Unpushed commits and file edits**: Before you leave a session that [can push to a repository](#limitations), ask Claude to commit and push work you want to keep.

## Limitations

Before relying on cloud sessions for a workflow, account for these constraints:

* **Rate limits**: cloud sessions share rate limits with all other Claude and Claude Code usage within your account. Running multiple tasks in parallel consumes more rate limits proportionately.
* **Time limits**: commands Claude runs and SessionStart hooks have default timeouts you can change, and a setup script is cached only when it finishes in roughly five minutes. See [Time limits](https://code.claude.com/docs/en/cloud-environments.md#time-limits)
* **Platform restrictions**: repository cloning in Anthropic-hosted environments and pull request creation require GitHub. Self-hosted [GitHub Enterprise Server](https://code.claude.com/docs/en/github-enterprise-server.md) instances are supported for Team and Enterprise plans. You can send a GitLab, Bitbucket, or other non-GitHub repository to a cloud session as a [local bundle](#send-local-repositories-without-github) by setting `CCR_FORCE_BUNDLE=1`, but the session can't push results back to that remote
  * **Self-hosted environments**: for a repository on another git host, see the [requirements for starting a session with `--environment`](https://code.claude.com/docs/en/self-hosted-environments-deploy#start-a-session-on-a-repository-outside-github).

## Related resources

* [Cloud environments](https://code.claude.com/docs/en/cloud-environments.md): configure network access, environment variables, and setup scripts for cloud sessions
* [Projects](https://code.claude.com/docs/en/claude-projects.md): one conversation where Claude coordinates parallel cloud sessions on your repositories and reports back
* [Ultrareview](https://code.claude.com/docs/en/ultrareview.md): run a deep multi-agent code review in a cloud sandbox
* [Cloud scheduled tasks](https://code.claude.com/docs/en/routines.md): automate work on a schedule, via API call, or in response to GitHub events
* [Hooks configuration](https://code.claude.com/docs/en/hooks.md): run scripts at session lifecycle events
* [All settings](https://code.claude.com/docs/en/settings-reference.md): all configuration options
* [Security](https://code.claude.com/docs/en/security.md): isolation guarantees and data handling
* [Data usage](https://code.claude.com/docs/en/data-usage.md): what Anthropic retains from cloud sessions
* [Claude Tag](https://claude.com/docs/claude-tag/overview): an organization-managed @Claude in Slack that runs on the same cloud infrastructure

</fetched-web-content>
```

---

### 19. Claude

*2026-12-26 23:39:00 IST · saved record 35 · model claude-haiku-5-5*

Tool call: **WebFetch** · call `[TOOL CALL 1106]`

`prompt`:

<!-- copy line=35 part=0 field="input:prompt" bytes=336 fenced=1 -->
```text
Continue reading this page. Quote verbatim (under 125 characters each) any sentence about sharing a session with other people, share links, viewers, public access, or uploading or moving a local session's history to claude.ai. Also list the section headings in this portion. Say clearly if this portion contains nothing on these topics.
```

<!-- copy line=35 part=0 field="input-rest" bytes=78 fenced=1 -->
```json
{
 "url": "https://code.claude.com/docs/en/remote-control",
 "offset": 39941
}
```

---

### 20. Tool result

*2026-12-26 23:39:00 IST · saved record 36*

Tool: **WebFetch** · call `[TOOL CALL 1106]`

<!-- copy line=36 part=0.0 field="result" bytes=32389 fenced=1 -->
````text
Fetched https://code.claude.com/docs/en/remote-control (HTTP 200 OK, text/markdown, 72138 characters, shown from character 39941).
<fetched-web-content>
pp like Telegram or Discord, or your own server | Your machine (CLI) | [Install a channel plugin](https://code.claude.com/docs/en/channels.md#quickstart) or [build your own](https://code.claude.com/docs/en/channels-reference.md) | Reacting to external events like CI failures or chat messages |
| [Self-hosted environments](https://code.claude.com/docs/en/self-hosted-environments) | Start a [cloud session](https://code.claude.com/docs/en/claude-code-on-the-web.md) and pick your organization's environment | Your organization's infrastructure | [Deploy runners](https://code.claude.com/docs/en/self-hosted-environments-quickstart.md), on Team and Enterprise plans | Cloud sessions that must run inside your network |
| [SSH sessions](https://code.claude.com/docs/en/desktop-ssh.md) | Start a session from the **Code** tab in [Claude Desktop](https://code.claude.com/docs/en/desktop.md) and pick your remote machine | A machine that you can log in to with `ssh`, such as a dev box or a cloud VM | [Add an SSH connection](https://code.claude.com/docs/en/desktop-ssh.md#connect-to-a-remote-machine-and-start-a-session) | Code on a remote machine, or tasks that [can keep running](https://code.claude.com/docs/en/desktop-ssh.md#leave-a-task-running) after you close your laptop |
| [Scheduled tasks](https://code.claude.com/docs/en/scheduled-tasks.md) | Set a schedule | [CLI](https://code.claude.com/docs/en/scheduled-tasks.md), [Desktop](https://code.claude.com/docs/en/desktop-scheduled-tasks.md), or [cloud](https://code.claude.com/docs/en/routines.md) | Pick a frequency | Recurring automation like daily reviews |

## Mobile push notifications

When Remote Control is active, Claude can send push notifications to your phone.

A push can arrive when a long-running task finishes or when Claude needs a decision from you. You can also request a push in your prompt, for example `notify me when the tests finish`. Beyond the two on/off toggles below, there is no per-event configuration.

To set up mobile push notifications:

**1. Install the Claude mobile app**

Download the Claude app for [iOS](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684) or [Android](https://play.google.com/store/apps/details?id=com.anthropic.claude).

**2. Sign in with your Claude Code account**

Use the same account and organization you use for Claude Code in the terminal.

**3. Allow notifications**

Accept the notification permission prompt from the operating system.

**4. Enable push in Claude Code**

In your terminal, run `/config` and enable **Push when Claude decides** for proactive notifications, **Push when actions required** for permission prompts and questions, or both.

If notifications don't arrive:

* If `/config` shows **No mobile registered**, open the Claude app on your phone so it can refresh its push token. The warning clears the next time Remote Control connects.
* On iOS, Focus modes and notification summaries can suppress or delay pushes. Check Settings → Notifications → Claude.
* On Android, aggressive battery optimization can delay delivery. Exempt the Claude app from battery optimization in system settings.

While you type in the connected terminal, Claude Code skips mobile push notifications. Outside server mode, set the [`CLAUDE_CLIENT_PRESENCE_FILE`](https://code.claude.com/docs/en/env-vars) variable to a marker file path to skip pushes for permission prompts and questions any time you are at the machine. Configure a screen-lock listener or similar tool to create the file when your screen unlocks and delete it when your screen locks.

## Limitations

* **One remote session per interactive process**: outside of server mode, each Claude Code instance supports one remote session at a time. Use [server mode](#start-a-remote-control-session) to run multiple concurrent sessions from a single process.
* **Local process must keep running**: Remote Control runs as a local process. If you close the terminal, quit the Desktop app or VS Code that runs the session on your machine, or otherwise stop the `claude` process, the session goes offline until you [bring it back](#resume-sessions-after-stopping-the-server). If you run `claude` from a terminal on a remote machine, start it inside `tmux` or `screen` to keep the session running after you disconnect from SSH.
* **Crashed sessions in server mode**: if a session served by `claude remote-control` crashes, send it a message from a connected device. Claude Code serves it again. Requires Claude Code v2.1.238 or later. If you started the server with `--spawn=session`, `--continue`, or `--session-id`, the server exits instead, so [restart it](#resume-sessions-after-stopping-the-server).
* **HTTP 403 refusals on a connected session**: once an interactive session is connected, Claude Code keeps retrying for up to three minutes when something between your machine and Anthropic's servers answers with HTTP 403, as can happen after a VPN or network change. If the refusals last longer, Claude Code disconnects, and the reason names what refused: a network edge, or a proxy, VPN, or firewall on your own network.
* **Extended network outage**: if your machine is awake but can't reach the network, what you do next depends on the mode:
  * **Server mode**: Claude Code gives up after roughly 10 minutes and the `claude remote-control` process exits. To restart the server, see [Resume sessions after stopping the server](#resume-sessions-after-stopping-the-server).
  * **Interactive session**: keep working locally. Until your terminal shows a Remote Control failure, Claude Code keeps retrying and reconnects on its own when the network returns. If your terminal shows a failure, wait until the network is back, then follow [the steps to reconnect after a failure](#session-ended-elsewhere).
* **Attachments that don't download**: if a file you attach from your phone or browser can't be downloaded to your machine, Claude still receives your message and the files that were downloaded. In place of the missing files, Claude Code adds a note such as `[1 of 3 attachments did not arrive]` to the message.
* **Presence heartbeats failing**: if an interactive session disconnects with `could not reach the Remote Control server for about 30 minutes`, run `/remote-control` to reconnect.
* **Forwarded dialogs expire**: Claude Code keeps forwarded permission prompts and `AskUserQuestion` questions open until you answer them. Some other forwarded dialogs, such as the model-choice prompt shown after a safety refusal, close after five minutes by default, and Claude Code continues with the dialog's no-action default. Set [`dialogExpiry`](https://code.claude.com/docs/en/settings-reference#dialogexpiry) to adjust or disable the deadline. Requires Claude Code v2.1.224 or later.
* **Unanswered Fable usage-credits prompts can end the turn**: the [consent prompt](https://code.claude.com/docs/en/model-config.md#fable-and-usage-credits) can close at the [`dialogExpiry`](https://code.claude.com/docs/en/settings-reference#dialogexpiry) deadline. Claude Code then [ends the turn](https://code.claude.com/docs/en/errors.md#the-prompt-to-confirm-went-unanswered) without sending the request.
* **Some commands are local-only**: commands such as `/resume` and `/claude-api` don't work when you type them from mobile or web. Claude can still [load the `/claude-api` skill automatically](https://code.claude.com/docs/en/skills#work-on-claude-api-projects) there. The following work from mobile and web:
  * Text-output commands: `/compact`, `/clear`, `/context`, `/usage`, `/exit`, `/usage-credits`, `/recap`, and `/reload-plugins`. The `/exit` and `/reload-plugins` commands work only when the session runs in an interactive terminal.
  * `/model`, `/effort`, `/fast`, `/color`, and `/rename`: pass the value as an argument, for example `/model sonnet` or `/effort high`. From mobile and web, `/model` and `/effort` take the argument in place of the terminal picker or slider.
  * `/fast on`: if the session runs in server mode or the Desktop app, use the **Fast mode** switch in the model menu at claude.ai/code instead. Check the [cost](https://code.claude.com/docs/en/fast-mode.md#understand-the-cost-tradeoff) first, since the switch applies right away. The switch requires the session to run Claude Code v2.1.340 or later.
  * `/mcp`: from the mobile app, returns a text summary of server status instead of opening the picker. On the web, `/mcp` on its own opens a directory of [claude.ai connectors](https://code.claude.com/docs/en/mcp.md#use-mcp-servers-from-claude-ai) instead of returning the summary. The `reconnect`, `enable`, and `disable` [subcommands](https://code.claude.com/docs/en/commands.md#all-commands) work from both when the session runs in an interactive terminal. `/mcp reconnect` with no server name retries every server that has failed or needs authentication. To authorize a claude.ai connector without the picker, see [Authorize a connector again from your shell](#authorize-a-connector-again-from-your-shell).
  * `/config`: from the mobile app, pass `key=value` to set a setting, or run it with no argument to list the keys you can set. On the web, `/config` opens **Settings > Code** instead.
  * If you're a Team or Enterprise member without billing access, `/usage-credits` from mobile or web doesn't send a [usage-credits request to your admin](https://code.claude.com/docs/en/costs.md#add-usage-credits-to-your-subscription). Sending requires a confirmation that appears only in the interactive CLI, so the command tells you to run it there instead.
  * `/autocompact`, from v2.1.221: pass the window size as an argument, for example `/autocompact 500k`. With no argument, it prints the current window size as text instead of opening the dialog the command shows in a terminal session.
  * `/advisor`, from v2.1.260: pass the model as an argument, for example `/advisor opus`, or pass `off` to turn the advisor off. Both forms apply to the current session only and leave your saved default unchanged. With no argument, it prints the current advisor as text instead of opening the picker.
  * `/output-style`, from v2.1.269: pass the style name as an argument, for example `/output-style concise`, or run it with no argument to list the styles. From mobile and web, you can list and select only [built-in styles](https://code.claude.com/docs/en/output-styles.md#built-in-output-styles). To use a [custom style](https://code.claude.com/docs/en/output-styles.md#create-a-custom-output-style), select it in the session itself.
  * `/focus`, from v2.1.281: pass `on` or `off` as an argument, for example `/focus on`, or run it with no argument to toggle the [focus view](https://code.claude.com/docs/en/commands.md#all-commands). Both forms apply to the current session only and leave your saved selection unchanged.
  * `/plan` and `/subtask`, from v2.1.345 with [feature-flag fetching](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching) on: pass the task as an argument, for example `/plan fix the auth bug`.
  * [`/autofix-pr`](https://code.claude.com/docs/en/claude-code-on-the-web#auto-fix-pull-requests), from v2.1.345 with feature-flag fetching on: select **Start auto-fix** when the app asks, then give your instructions in the cloud session that starts.
  * [`/ultrareview`](https://code.claude.com/docs/en/ultrareview), from v2.1.345 with feature-flag fetching on: select **Run ultrareview** when Claude Code asks.

## Authorize a connector again from your shell

When a claude.ai connector needs authentication in a session you drive over Remote Control, the `/mcp` panel isn't available from the mobile app or the web. Get the authorization link from a terminal on the machine where the session runs, then open the link on the device you're using. You can't run the command from the mobile app or the web. A line you send from there that starts with `!` goes to Claude as a message and doesn't run in [shell mode](https://code.claude.com/docs/en/interactive-mode.md#shell-mode-with-prefix).

**1. Get the authorization link**

In a terminal on the machine where the session runs, such as over SSH, run `claude mcp login` with the connector's name in quotes. A connector's name starts with `claude.ai`, such as `claude.ai Slack` for the Slack connector. The following command gets the link for the Slack connector:

```bash theme={null}
claude mcp login "claude.ai Slack" --no-browser
```

The command prints a claude.ai link and exits. Open the link in your browser and finish authorizing on claude.ai. `--no-browser` keeps the command from opening a browser on that machine, which might not be the device you're using.

**2. Use the connector in a session**

Start a new session, or reconnect the connector in the session that's already running:

* **New session**: a session you start after authorizing connects to the connector without any further step.
* **Running session**: run `/mcp reconnect` with the same name and no quotes, at the Claude Code prompt or from the mobile app or the web. To check that your session accepts the command from there, see the `/mcp` entry under [which commands work from mobile and web](#limitations).

The following command reconnects the Slack connector:

```text theme={null}
/mcp reconnect claude.ai Slack
```

In the terminal, Claude Code says it reconnected to `claude.ai Slack`. From the mobile app or the web, the reply is `Reconnected "claude.ai Slack".`

## Troubleshooting

### "Remote Control disconnected" or "Can't reach"

At [claude.ai/code](https://claude.ai/code) or in the Desktop app, **Remote Control disconnected** or a **Can't reach** message means your browser or app lost contact with Claude Code on your computer. Neither message tells you whether Claude or a subagent you were watching is still working on your computer. On that computer, check the state Claude Code is in and follow the matching step to reconnect:

* **An interactive session shows `Remote Control disconnected`**: follow [the reconnect steps for the reason that line gives](#session-ended-elsewhere)
* **Claude Code is running and shows no failure**: an interactive session reconnects by itself once the machine is awake and online, so you don't need to act. If you used `claude remote-control`, see **Extended network outage** under [Limitations](#limitations)
* **Claude Code isn't running**: [start it again and bring the session back](#resume-sessions-after-stopping-the-server)

### "Remote Control requires a claude.ai subscription"

You're not signed in with a claude.ai account, or another credential is taking precedence over your login. The message takes one of these forms:

* Signed out, from `/remote-control`: `Remote Control requires a claude.ai subscription.` or `/remote-control requires a claude.ai subscription.`
* Signed out, from `claude remote-control`: `You must be logged in to use Remote Control. Remote Control is only available with claude.ai subscriptions.`
* Signed in, but an API key or token is in use: `Remote Control requires claude.ai subscription auth.` followed by the credential in use, such as `ANTHROPIC_API_KEY is set, so this session is using API-key auth`. An `apiKeyHelper` setting and `ANTHROPIC_AUTH_TOKEN` are named the same way.

In your shell, run `claude auth login`. If the message names another credential, remove it and restart Claude Code:

* **`ANTHROPIC_API_KEY` or `ANTHROPIC_AUTH_TOKEN`**: remove it wherever it's set, in your shell environment or the [`env` block](https://code.claude.com/docs/en/settings-reference#env) of a settings file
* **`apiKeyHelper`**: remove that setting

### "Remote Control requires a full-scope login token"

You're authenticated with a long-lived token from `claude setup-token` or the `CLAUDE_CODE_OAUTH_TOKEN` environment variable. These tokens can't establish Remote Control sessions. Remove `CLAUDE_CODE_OAUTH_TOKEN` from your shell environment or the `env` block of your [settings file](https://code.claude.com/docs/en/settings-reference.md#env), run `claude auth login`, then restart Claude Code.

### "Unable to determine your organization for Remote Control eligibility"

Your cached account information is stale or incomplete. Run `claude auth login` to refresh it.

### "Remote Control isn't enabled for this account"

Claude Code checked Remote Control availability for the account you're signed in with and the check came back off. The usual cause is cached entitlements that are out of date after a plan change. Run `claude auth logout` then `claude auth login` to refresh them, and update Claude Code if you're on an old version.

Run `claude doctor` to see which individual eligibility check failed.

Before v2.1.239, this message read "Remote Control is not yet enabled for your account".

### "Couldn't verify Remote Control eligibility"

Claude Code could not reach the feature-flag service to check whether Remote Control is enabled for your account, typically because you are offline or a proxy is blocking the request. Retry once you have network access, or run `claude doctor` for details. The related message "Couldn't verify your organization's Remote Control policy" means Claude Code hit an error reading that policy, and has the same fix.

### "Remote Control requires feature-flag evaluation"

An [environment variable](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching) that turns off feature-flag evaluation is set, and the full message names the variable Claude Code found. On versions before 2.1.154, the same configuration produces "Remote Control is not yet enabled for your account" instead. What to do depends on the variable the message names:

* **`CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC`, `CLAUDE_CODE_DISABLE_FEATURE_FLAGS`, or `DISABLE_GROWTHBOOK`**: unset the variable wherever it's set, in your shell environment or in the `env` block of a [`settings.json` file](https://code.claude.com/docs/en/settings-reference#all-settings).
* **`DISABLE_TELEMETRY` or `DO_NOT_TRACK`**: on a Pro, Max, Ultra, Team, or Enterprise plan with `CLAUDE_CODE_DISABLE_FEATURE_FLAGS` and `DISABLE_GROWTHBOOK` unset, Remote Control stays available with these variables set, unless your organization requires [Trusted Devices](#trusted-devices). If it does, unset the variable wherever it's set to use Remote Control. On v2.1.154 through v2.1.282, you see this message with either variable set, so update Claude Code to a version that meets the [requirement for these variables](#requirements).

### "Remote Control is only available when using Claude via api.anthropic.com"

The session isn't talking to the Anthropic API directly, which Remote Control requires. This happens on Amazon Bedrock, Google Cloud's Agent Platform, and Microsoft Foundry. It also happens when [`ANTHROPIC_BASE_URL`](https://code.claude.com/docs/en/env-vars) points at a host other than `api.anthropic.com`, such as an [LLM gateway](https://code.claude.com/docs/en/llm-gateway) or proxy, even if you sign in with claude.ai. See the [error reference](https://code.claude.com/docs/en/errors.md#remote-control-requires-the-anthropic-api) for the full cause list.

The message names what routed the session away from the Anthropic API, such as `CLAUDE_CODE_USE_BEDROCK` or a custom `ANTHROPIC_BASE_URL`. If you have an eligible claude.ai login, unset the named variable, remove it from the `env` key in [settings](https://code.claude.com/docs/en/settings.md) if you set it there, and restart the session.

### "Remote Control is disabled by your organization's policy"

A policy blocks Remote Control. Check these causes in order:

* **The error mentions `disableRemoteControl`**: remove the key from your settings files. If it's in [managed settings](https://code.claude.com/docs/en/managed-settings.md), ask your administrator. Changing your sign-in or the organization toggle won't help.
* **Your claude.ai plan is Pro, Max, or Ultra**: Claude Code is still signed in under a Team or Enterprise organization from an earlier login, so it checks that organization's Remote Control policy. Run `/status` to see which plan and organization your sign-in uses. Run `claude auth logout` then `claude auth login` to sign in again under your current plan.
* **The message doesn't say to contact your organization admin**: with the [HIPAA configuration](https://code.claude.com/docs/en/hipaa-setup.md) applied, Remote Control is off by default, and an Owner can turn it on once the unified HIPAA configuration is applied. Before v2.1.267, this case showed "Remote Control isn't available for your organization due to its compliance policy" instead.
  * **To check**: run `/status` and look for `HIPAA` on the `Organization configuration` line
  * **To turn it on**: ask an Owner to follow [Cloud sessions and Remote Control under the HIPAA configuration](https://code.claude.com/docs/en/hipaa-setup.md#cloud-sessions-and-remote-control-under-the-hipaa-configuration), then restart Claude Code
* **Remote Control works for others in your organization but not for you**: if your Enterprise organization manages your access with [custom roles](https://support.claude.com/en/articles/13930452), your roles can be the cause. Remote Control needs both the cloud sessions permission and the **Claude Code remote control** permission. Ask an Owner to check whether your roles include both and add what's missing at [**Organization settings > Roles**](https://claude.ai/admin-settings/roles).
* **An Owner sees a [Zero Data Retention](https://code.claude.com/docs/en/zero-data-retention.md) banner in [admin settings](https://claude.ai/admin-settings/claude-code)**: Remote Control isn't available for your organization, and an Owner can't turn it on.
* **Otherwise, an Owner hasn't enabled it for your organization**: Remote Control is off by default on Team and Enterprise plans. An Owner can enable it at [claude.ai/admin-settings/claude-code](https://claude.ai/admin-settings/claude-code) by turning on the **Remote Control** toggle. This toggle is a server-side organization setting.

Before v2.1.281, this message also appeared when Claude Code hadn't loaded your organization's policy on this machine, for example after starting offline. Later versions report that state as [`Couldn't verify your organization's policy for remote control`](#couldnt-verify-your-organizations-policy-for-remote-control) instead.

### "Remote Control was turned off by your organization's policy"

Your organization's policy stopped allowing Remote Control while a session was connected, so Claude Code disconnected it. What happens to the session depends on how you started Remote Control:

* **With `/remote-control`, `claude --remote-control`, or [auto-connect](#enable-remote-control-for-all-sessions)**: the session keeps running without Remote Control, and Claude Code archives it at claude.ai
* **With `claude remote-control`**: the server stops and archives the sessions it was serving, then exits

To find one of these sessions again, open your [archived sessions](https://code.claude.com/docs/en/claude-code-on-the-web.md#find-an-archived-session) at claude.ai/code.

Remote Control doesn't reconnect on its own. To turn it back on after your organization allows it again, run `/remote-control` in the session or `claude remote-control` in your shell. Either command can fail with [`Remote Control is disabled by your organization's policy`](#remote-control-is-disabled-by-your-organizations-policy) until Claude Code on this machine has fetched the changed policy. An open session fetches it about once an hour.

### "Couldn't verify your organization's policy for remote control"

Claude Code couldn't fetch your organization's policy and has no saved copy on this machine to use instead, so it keeps Remote Control off until it can confirm that your organization allows it. This usually happens when you start Claude Code offline or before a VPN connects, or when a proxy interferes with the request. On a slow connection it can also appear while the first request is still in flight.

The message takes one of these forms:

* From `/remote-control` or `claude remote-control`: `Couldn't verify your organization's policy for remote control.` followed by what to do next
* From [auto-connect](#enable-remote-control-for-all-sessions) when a session starts: `couldn't verify your organization's policy — check your network connection and try again`, prefixed with `Remote Control failed` in the notification and `Remote Control disconnected` in the conversation. The session then leaves Remote Control off.

Restore your network connection first. Restart Claude Code if the message says to, then run `/remote-control` or run the command again. If the message keeps appearing, run `claude doctor` and read its `Organization policy` line, which says why the policy didn't load.

Before v2.1.281, this state showed `Remote Control is disabled by your organization's policy` instead.

### "Remote credentials fetch failed"

Claude Code couldn't obtain a short-lived credential from the Anthropic API to establish the connection. To see the full error, start a session from your shell with a debug log, then search the log for `code-session`:

```bash theme={null}
claude --remote-control --debug-file claude-debug.log
```

Common causes:

* Network or proxy issue: a firewall or proxy may be blocking the outbound HTTPS request. Remote Control requires access to the Anthropic API on port 443.
* Session creation failed: if you also see `Session creation failed — see debug log`, the failure happened earlier in setup. Run the same search to find the error.

### "working folder not found"

In the terminal running [`claude remote-control`](#start-a-remote-control-session), `Session failed: working folder not found:` followed by a quoted path means a session couldn't start because no folder exists at that path.

* **The server is still running**: restore the folder and start the session again, or stop the server
* **The server has exited**: run `claude remote-control` again from a folder that exists

Before v2.1.318, a session that failed this way showed `Session failed: spawn error:` and an `ENOENT` message that named a program file instead of the missing folder.

### "The program file this Remote Control started from is gone"

This warning in the terminal running [`claude remote-control`](#start-a-remote-control-session) means the program file the server started from is missing, and new sessions run the newer version that replaced it. To move the server to that version too, stop it and run `claude remote-control` again. If Claude Code is installed on network storage, restart the server now and follow [Install on network storage](https://code.claude.com/docs/en/setup.md#install-on-network-storage). Otherwise, new sessions start without a restart.

When the program file is gone and Claude Code finds no newer version to run, new sessions fail. The terminal shows an error such as `Session failed: program not found:`, or `Session failed: spawn error:` with `ENOENT`. Stop the server, [install Claude Code](https://code.claude.com/docs/en/setup.md#install-claude-code) again if `claude` doesn't run in your shell, and run `claude remote-control` again. Before v2.1.318, new sessions failed this way even with a newer version installed.

### "Couldn't reconnect to your Remote Control session"

When you resume a conversation with `claude --resume` or `claude --continue`, Claude Code reconnects to the Remote Control session recorded in that conversation. This message means the reconnection failed for a reason that may be temporary, such as a network interruption or a server error, so Claude Code can't confirm whether the remote session still exists.

The full message looks like this:

```text theme={null}
Couldn't reconnect to your Remote Control session. Retry, or start a fresh session without --resume.
```

Run `/remote-control` to retry the connection, or start a new session with `claude --remote-control` to create a new Remote Control session. Your local session keeps running without Remote Control in the meantime.

If the server reports that the previous session is gone, you don't see this message. Claude Code starts a new session in its place or shows [`Previous session is unavailable — run /remote-control to start a new one`](#previous-session-is-unavailable).

### "Previous session is unavailable — run /remote-control to start a new one"

Claude Code couldn't bring back the previous Remote Control session and stopped instead of starting a new one on its own. You can see this message after you resume a conversation with `claude --resume` or `claude --continue`, or after Claude Code [reconnects on its own following a disconnect](https://code.claude.com/docs/en/errors.md#remote-control-couldnt-refresh-your-login).

Run `/remote-control` to start a new Remote Control session under the current login; your local session keeps running without Remote Control in the meantime. The related message `Remote Control could not verify the signed-in account — run /remote-control to reconnect` has the same fix. If you run `/remote-control` after `Previous session is unavailable` without restarting Claude Code first, Claude Code leaves the conversation's earlier messages out of the new session.

### "Remote Control got an unexpected server response"

The Remote Control server accepted a request but replied in a form this version of Claude Code couldn't read, while creating the remote session or fetching its credentials. Exit Claude Code, run `claude update`, and resume the conversation with `claude --continue`. Then run `/remote-control` to reconnect.

### "Trusted devices now required — run /remote-control to start a new session"

This message means your Remote Control session started without the [Trusted Devices](#trusted-devices) requirement, and the requirement now applies to you. Your local session keeps running without Remote Control.

If you set `DISABLE_TELEMETRY` or `DO_NOT_TRACK`, check the [Remote Control requirement for these variables](#requirements) before you start a new session. At the Claude Code prompt in your terminal, run `/remote-control` to start a new Remote Control session. Then [open the new session](#connect-from-another-device) from your phone or browser. The new session has a different URL, and your phone or browser might not show the conversation's earlier messages.

### "Your organization requires Trusted Devices for Remote Control, but this device is not enrolled"

Your organization has [Trusted Devices](#trusted-devices) enabled and this machine has not enrolled yet. Run `/login` in Claude Code. Enrollment happens as part of sign-in.

### "session expired for trusted-device check"

Your sign-in is more than 18 hours old. Run `/login` in Claude Code, or confirm with Face ID, Touch ID, Windows Hello, or a passkey when claude.ai or the mobile app prompts you. See [Trusted Devices](#trusted-devices).

## Related resources

* [Use Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web.md): run sessions in the cloud instead of your machine, configured through [cloud environments](https://code.claude.com/docs/en/cloud-environments.md)
* [Cross-session messaging](https://code.claude.com/docs/en/cross-session-messaging.md): let Claude message your sessions on other machines or your [cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web.md)
* [Channels](https://code.claude.com/docs/en/channels.md): forward Telegram, Discord, or iMessage into a session so Claude reacts to messages while you're away
* [Authentication](https://code.claude.com/docs/en/authentication.md): set up `/login` and manage credentials for claude.ai
* [CLI reference](https://code.claude.com/docs/en/cli-reference.md): full list of flags and commands including `claude remote-control`
* [Security](https://code.claude.com/docs/en/security.md): how Remote Control sessions fit into the Claude Code security model
* [Data usage](https://code.claude.com/docs/en/data-usage.md): what data flows through the Anthropic API during local, Remote Control, and cloud sessions

</fetched-web-content>
````

---

### 21. Claude

*2026-12-26 23:39:00 IST · saved record 37 · model claude-haiku-5-5*

Tool call: **WebFetch** · call `[TOOL CALL 1107]`

`prompt`:

<!-- copy line=37 part=0 field="input:prompt" bytes=334 fenced=1 -->
```text
Continue reading this page's command table. Quote verbatim the table rows (short, under 125 characters of the description) for /remote-control, /rc, /teleport, /team-onboarding, and any row whose name is /share or that mentions sharing a session or conversation. Say whether a separate /share row exists. Say if any part was not read.
```

<!-- copy line=37 part=0 field="input-rest" bytes=72 fenced=1 -->
```json
{
 "url": "https://code.claude.com/docs/en/commands",
 "offset": 39947
}
```

---

### 22. Tool result

*2026-12-26 23:39:00 IST · saved record 38*

Tool: **WebFetch** · call `[TOOL CALL 1107]`

<!-- copy line=38 part=0.0 field="result" bytes=22099 fenced=1 -->
```text
Fetched https://code.claude.com/docs/en/commands (HTTP 200 OK, text/markdown, 61866 characters, shown from character 39947).
<fetched-web-content>
equest: wait and [continue automatically when the limit resets](https://code.claude.com/docs/en/interactive-mode.md#wait-for-a-usage-limit-to-reset), add [usage credits](https://code.claude.com/docs/en/costs.md#add-usage-credits-to-your-subscription), or upgrade your plan. Claude Code can also open this menu on its own when you hit a limit at your own terminal. See [Turn automatic continue off](https://code.claude.com/docs/en/interactive-mode.md#turn-automatic-continue-off). Requires a claude.ai subscription. The wait-and-continue rows require Claude Code v2.1.234 or later |
| `/recap` | Generate a one-line summary of the current session on demand. See [Session recap](https://code.claude.com/docs/en/interactive-mode.md#session-recap) for the automatic recap that appears after you've been away |
| `/reload-plugins [--force]` | Reload all active [plugins](https://code.claude.com/docs/en/plugins/overview.md) to apply pending changes without restarting. Reports counts for each reloaded component and flags any load errors. When the reload would change which MCP tools are loaded and invalidate the prompt cache, the command warns and skips unless you pass `--force`. Also available in non-interactive mode (`-p`), the Agent SDK, and the desktop app, where it runs only on input typed directly into the session and doesn't apply plugin MCP server changes; requires Claude Code v2.1.260 or later. See [Apply plugin changes without restarting](https://code.claude.com/docs/en/plugins/cli-reference.md#reload-plugins) |
| `/reload-skills` | Re-scan [skill](https://code.claude.com/docs/en/skills.md) and command directories so skills added or changed on disk during the session become available without restarting. Reports how many skills are available and how many were added or removed |
| `/remote-control` | Make this session available for [Remote Control](https://code.claude.com/docs/en/remote-control.md) from claude.ai. Running it while signed out prints that Remote Control requires a claude.ai subscription and tells you how to sign in. Alias: `/rc` |
| `/remote-env` | Choose the default [cloud environment](https://code.claude.com/docs/en/cloud-environments.md#select-an-environment-from-the-cli) for cloud sessions you start from the CLI |
| `/rename [name]` | Rename the current session and show the name on the prompt bar. Without a name, auto-generates one from conversation history. Also available in non-interactive mode (`-p`). Claude Code caps the name at 200 characters and replaces its control characters and most invisible characters with spaces. If that leaves the name empty, you see `That name is empty once invisible characters are removed. Usage: /rename <name>` |
| `/restart` | Restart Claude Code and resume this session, which applies an installed update. Run it when the footer offers it after an update installs. Requires a Pro, Max, or Ultra plan and a native install on macOS or Linux, not WSL. Requires Claude Code v2.1.288 or later. Alias: `/update` |
| `/resume [session]` | Resume a conversation by ID or name, or open the session picker. [Background sessions](https://code.claude.com/docs/en/agent-view.md) appear in the picker marked with `bg`. Resuming one that is still running, from the picker or by ID or name, [opens that session](https://code.claude.com/docs/en/sessions.md#resume-a-running-background-session): your current conversation moves to the background and this terminal attaches to the running one. Press `←` on an empty prompt to return to agent view, which also lists the conversation you left. Before v2.1.285, Claude Code refused and told you to open the session with `claude attach` or stop it first. Alias: `/continue` |
| `/review [low\|medium\|high\|xhigh\|max\|ultra] [--fix] [--comment] [--include-nits] [--include-pre-existing] [--max-findings n\|all\|default] [pr#\|branch\|path]` | Alias of [`/code-review`](https://code.claude.com/docs/en/code-review-local): reviews the current diff, or a PR number, branch, or path you pass, such as `/review 1234`, and takes the same effort levels and flags. For a deep cloud review, use [`/code-review ultra`](https://code.claude.com/docs/en/ultrareview) |
| `/rewind` | Rewind the conversation and/or code to a previous point, or summarize from a selected message. See [checkpointing](https://code.claude.com/docs/en/checkpointing.md). Aliases: `/checkpoint`, `/undo` |
| `/run` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Launch and drive your project's app to see a change working, not only passing tests. See [Run and verify your app](https://code.claude.com/docs/en/skills.md#run-and-verify-your-app) |
| `/run-skill-generator` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Teach `/run` and `/verify` how to build, launch, and drive your project's app from a clean environment by writing a per-project [skill](https://code.claude.com/docs/en/skills.md#run-and-verify-your-app) |
| `/sandbox` | Toggle [sandbox mode](https://code.claude.com/docs/en/sandboxing.md). Available on supported platforms only |
| `/schedule [description]` | Create, update, list, or run [cloud scheduled tasks](https://code.claude.com/docs/en/routines.md), formerly routines. Claude walks you through the setup conversationally. You can also ask about a [scheduled task's recent runs](https://code.claude.com/docs/en/routines.md#manage-scheduled-tasks-from-the-cli). Alias: `/routines` |
| `/scroll-speed` | Adjust mouse wheel [scroll speed](https://code.claude.com/docs/en/fullscreen.md#mouse-wheel-scrolling) interactively. Available in [fullscreen rendering](https://code.claude.com/docs/en/fullscreen.md) only and not in the JetBrains IDE terminal |
| `/security-review` | Analyze the changes on your current branch for security vulnerabilities. Reviews the diff between your branch and origin's default branch, identifying risks like injection, auth issues, and data exposure. Needs an `origin` remote; if the review fails with an `ambiguous argument` error, see the [error reference](https://code.claude.com/docs/en/errors.md#security-review-fails-without-origin-head) |
| `/setup-bedrock` | Configure [Amazon Bedrock](https://code.claude.com/docs/en/amazon-bedrock.md) authentication, region, and model pins through an interactive wizard. [Hidden from the command menu](#how-the-command-menu-matches-what-you-type) until `CLAUDE_CODE_USE_BEDROCK=1` is set; type it in full. First-time Amazon Bedrock users can also access this wizard from the login screen |
| `/setup-vertex` | Configure [Google Cloud's Agent Platform](https://code.claude.com/docs/en/google-vertex-ai.md) authentication, project, region, and model pins through an interactive wizard. [Hidden from the command menu](#how-the-command-menu-matches-what-you-type) until `CLAUDE_CODE_USE_VERTEX=1` is set; type it in full. First-time Google Cloud's Agent Platform users can also access this wizard from the login screen |
| `/ship [level] [pr] [+bot]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Commit and push your work [where `/ship` can](https://code.claude.com/docs/en/ship-command#what-%2Fship-commits-and-pushes), open a GitHub, [GitLab, Bitbucket, or Azure DevOps](https://code.claude.com/docs/en/ship-command.md#set-up-%2Fship-and-%2Fsteward) pull request if your branch has none, then review the change. Claude then watches the pull request in this session and pushes fixes for review feedback and failing checks. `/ship stop` ends the watch. See [Get a pull request ready with `/ship`](https://code.claude.com/docs/en/ship-command). If the command is missing, see [Troubleshooting](https://code.claude.com/docs/en/ship-command-troubleshooting.md) |
| `/ship:review` | Alias for [`/code-review`](https://code.claude.com/docs/en/code-review-local) |
| `/simplify [target]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Review the changed code for cleanup opportunities and apply the fixes. Four review [agents](https://code.claude.com/docs/en/sub-agents.md) run in parallel, covering reuse of existing helpers, simplification, efficiency, and whether the change is at the right level of abstraction. The review doesn't look for correctness bugs. Use `/code-review` to find bugs. Pass a path or PR reference to review a specific target |
| `/skill-doctor` | Show what each of your [skills](https://code.claude.com/docs/en/skills.md) costs in context and how often it gets used, so you can [find skills to turn off](https://code.claude.com/docs/en/skills.md#find-unused-skills). Requires Claude Code v2.1.252 or later and [feature-flag fetching](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching) |
| `/skills` | List available [skills](https://code.claude.com/docs/en/skills.md). Type to filter the list by name, description, or source. Press `t` to sort by token count, `Space` or `Enter` to [cycle a skill's visibility to Claude and the `/` menu](https://code.claude.com/docs/en/skills#override-skill-visibility-from-settings), and `Esc` to save and close. You can't cycle plugin skills, skills whose frontmatter sets `disable-model-invocation: true`, or skills with a `skillOverrides` entry in managed settings or the `--settings` flag |
| `/slides [brief]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Make a new presentation as a [Claude Slides](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them#h_11d5a9a5fa) artifact filled from your brief, for example `/slides a quarterly review of the platform team`. Requires Claude Code v2.1.265 or later, a session where [artifacts are available](https://code.claude.com/docs/en/artifacts.md#availability), and an account where the [Slides template is available](https://code.claude.com/docs/en/artifacts.md#start-from-a-slides-design-or-docs-template); otherwise the command doesn't appear. Available on the Anthropic API. On Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry, and Claude Platform on AWS, artifacts aren't available, so the command is unavailable there |
| `/stats` | Alias for `/usage`. Opens on the Stats tab |
| `/status` | Open the Settings interface on the Status tab, showing version, model, account, and connectivity. A `Session kind` row reads `background job · attached` or `background job · unattended` in a [background session](https://code.claude.com/docs/en/agent-view.md), depending on whether a terminal is attached, and `interactive` in any other session. Works while Claude is responding |
| `/statusline` | Configure Claude Code's [status line](https://code.claude.com/docs/en/statusline.md). Describe what you want, or run without arguments to auto-configure from your shell prompt |
| `/steward [pr] [+bot]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Watch your open pull request on GitHub, GitLab, Bitbucket, or Azure DevOps in this session and push fixes for review feedback and failing checks. Skips the review that [`/ship`](https://code.claude.com/docs/en/ship-command) runs first. `/steward stop` ends the watch. See [Watch without a review using `/steward`](https://code.claude.com/docs/en/ship-command#start-a-watch-with-%2Fsteward). If the command is missing, see [Troubleshooting](https://code.claude.com/docs/en/ship-command-troubleshooting.md). Alias: `/ship:steward` |
| `/stickers` | Check Claude Code sticker availability |
| `/stop` | Stop the [background session](https://code.claude.com/docs/en/agent-view.md) you're attached to, or the one you send it to as a [peek reply](https://code.claude.com/docs/en/agent-view.md#peek-and-reply); the transcript and any worktree are kept. To detach without stopping, use `/exit` or press `←` |
| `/subtask <task>` | Spawn a [forked subagent](https://code.claude.com/docs/en/sub-agents.md#fork-the-current-conversation): a background subagent that inherits the full conversation and works on the task while you keep working. Its result returns to this conversation when it finishes. To copy the conversation into a separate background session instead, use `/fork`. When [agent view is turned off](https://code.claude.com/docs/en/agent-view.md#turn-off-agent-view), `/subtask` isn't available and `/fork` spawns the forked subagent instead |
| `/tags [tag=value ...\|clear]` | Choose up to five of your admin's tags for this session's usage reports. Run `/tags` alone to pick from a list. Available on Enterprise plans, depending on your organization's [data and compliance setup](https://support.claude.com/en/articles/18251257-track-spend-by-cost-code-with-project-tags). Requires Claude Code v2.1.345 or later, a claude.ai sign-in, [feature-flag fetching](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching), and a tag with predefined values that's **Optional** or **Required** for **Chats and sessions**. Not available in [cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web.md) |
| `/tasks` | View and manage background work in the current session, including subagents that have finished. Also available as `/bashes` |
| `/team-onboarding` | Generate a team onboarding guide from your Claude Code usage history. Claude analyzes your sessions, commands, and MCP server usage from the past 30 days. It produces a markdown guide a teammate can paste as a first message to get set up quickly. For claude.ai subscribers on Team and Enterprise plans, it can also return a share link teammates can open directly in Claude Code |
| `/teleport` | Pull a [cloud session](https://code.claude.com/docs/en/claude-code-on-the-web.md#from-cloud-to-terminal) into this terminal. Opens a picker, then loads the conversation. Also available as `/tp`. Requires a claude.ai subscription |
| `/terminal-setup` | [Install a Shift+Enter keybinding for newlines](https://code.claude.com/docs/en/terminal-config.md#enter-multiline-prompts) in VS Code, Cursor, Devin Desktop, Alacritty, or Zed. In Apple Terminal, [turn off the audible bell](https://code.claude.com/docs/en/terminal-config.md#enable-option-key-shortcuts-on-macos) instead. In iTerm2, [turn on clipboard access so that `/copy` works](https://code.claude.com/docs/en/terminal-config#enable-option-key-shortcuts-on-macos) |
| `/theme` | Change the color theme. Includes an `auto` option that matches your terminal's light or dark background, light and dark variants, colorblind-accessible (daltonized) themes, ANSI themes that use your terminal's color palette, and any [custom themes](https://code.claude.com/docs/en/terminal-config.md#create-a-custom-theme) from `~/.claude/themes/` or plugins. Select **New custom theme…** to create one |
| `/tui [classic\|fullscreen]` | Set the terminal UI renderer and relaunch into it. `fullscreen` enables the [flicker-free alt-screen renderer](https://code.claude.com/docs/en/fullscreen.md). `default`, or `classic` on v2.1.327 or later, selects the classic renderer. With no argument, prints the active renderer |
| `/ultraplan <prompt>` | Removed. Use [plan mode](https://code.claude.com/docs/en/permission-modes.md#analyze-before-you-edit-with-plan-mode) instead. Previously sent a planning task to a [cloud session](https://code.claude.com/docs/en/claude-code-on-the-web.md) for review in your browser |
| `/ultrareview [PR or branch]` | Run a deep, multi-agent code review in a cloud sandbox with [ultrareview](https://code.claude.com/docs/en/ultrareview.md). Pass a PR reference to review that pull request, or a base branch or commit to change the comparison base. The preferred invocation is `/code-review ultra`, and `/ultrareview` is an alias. Includes 3 free runs on Pro, Max, and Ultra, then requires [usage credits](https://support.claude.com/en/articles/12429409-extra-usage-for-paid-claude-plans) |
| `/update-config [request]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Describe a settings change, such as allowing a command, setting an environment variable, or adding a [hook](https://code.claude.com/docs/en/hooks.md), and Claude edits the matching [`settings.json`](https://code.claude.com/docs/en/settings) file. For options such as theme and model, use `/config` instead |
| `/upgrade` | Open the upgrade page in your browser to switch to a higher plan tier. When no browser can open the page, for example over SSH, the command prints the page's URL above its sign-in prompt. Printing the URL requires Claude Code v2.1.323 or later |
| `/usage` | Show session cost, plan usage limits, and activity stats. On a Pro, Max, Ultra, Team, or Enterprise plan, includes a [breakdown of what counts against your plan limits](https://code.claude.com/docs/en/costs.md#plan-usage-breakdown). Behind a Claude apps gateway that tracks spend, shows [your spend through the gateway](https://code.claude.com/docs/en/claude-apps-gateway-spend-limits.md#usage-warnings-in-claude-code). `/cost` and `/stats` are aliases |
| `/usage-credits` | Configure usage credits, or request them from your admin, when you hit a limit. Opens your [usage-credits billing settings](https://code.claude.com/docs/en/costs.md#add-usage-credits-to-your-subscription) in the browser. Team and Enterprise members without billing access instead send a usage-credits request to their admin from the CLI. At a terminal where no browser can open the page, for example over SSH, the command prints the URL. Printing it requires Claude Code v2.1.205 or later. Previously `/extra-usage` |
| `/verify` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Confirm a code change does what it should by building your project's app, running it, and observing the result, rather than relying on tests or type checks. See [Run and verify your app](https://code.claude.com/docs/en/skills.md#run-and-verify-your-app) |
| `/vim` | Removed in v2.1.92. To toggle between Vim and Normal editing modes, use `/config` → Editor mode |
| `/voice [hold\|tap\|off]` | Toggle [voice dictation](https://code.claude.com/docs/en/voice-dictation.md), or enable it in a specific mode. Requires a Claude.ai account |
| `/web-setup` | Connect your GitHub account for [cloud sessions](https://code.claude.com/docs/en/web-quickstart.md#connect-from-your-terminal) using your local `gh` CLI credentials |
| `/whiteboard [brief]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Make a new whiteboard from your brief as a [Claude Whiteboards](https://support.claude.com/en/articles/18324319-get-started-with-claude-whiteboards) artifact, for example `/whiteboard a service map of the checkout flow`. Requires Claude Code v2.1.323 or later, a session where [artifacts are available](https://code.claude.com/docs/en/artifacts.md#availability), and an account where the [Whiteboards template is available](https://code.claude.com/docs/en/artifacts.md#start-from-a-slides-design-or-docs-template). When your organization has that template off, the command doesn't appear, so ask an Owner to [turn it on](https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans#h_6e06d8f1a8) |
| `/workflow-authoring` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Load the reference for writing [dynamic workflow](https://code.claude.com/docs/en/workflows.md) scripts: the script API, resume behavior, quality patterns, and worked examples. Claude normally loads it on its own before writing a script; run it yourself before [editing a saved script by hand](https://code.claude.com/docs/en/workflows.md#edit-a-saved-script). Available when dynamic workflows are enabled, and requires Claude Code v2.1.248 or later |
| `/workflows` | Open the [workflow](https://code.claude.com/docs/en/workflows.md#watch-the-run) progress view to watch, pause, resume, or save running and completed workflows |

## How the command menu matches what you type

Claude Code filters the `/` menu as you type. Each bullet below covers one thing you might notice while filtering:

* **Highlighting**: Claude Code highlights the top suggestion only when the letters after the `/` match a command's name or alias, from the start of the name or from a word within it, ignoring the `:`, `_`, and `-` separators. Typing `/adddir` highlights `/add-dir`, and typing `/new` highlights `/clear` through its alias. Press `Enter` to run the highlighted suggestion. These highlighting rules require Claude Code v2.1.236 or later.
* **After a typo**: Claude Code highlights nothing. The close matches stay listed, and you can pick one with `Tab` or the arrow keys, but `Enter` submits your text as typed and reports [Unknown command](https://code.claude.com/docs/en/errors.md#unknown-command).
* **Commands that aren't available to you**: Claude Code leaves most of them out of the menu. When nothing matches, Claude Code shows `No commands match "/name"`. If you submit an unavailable command, you see [Unknown command](https://code.claude.com/docs/en/errors.md#unknown-command) or a message that says why the command is unavailable.
* **Hidden commands**: Claude Code keeps a few available commands, such as `/heapdump`, out of the menu by design. A partial name never brings a hidden command into the menu: if the partial matches nothing visible, Claude Code shows the same no-match message. Claude Code lists the command only once you've typed its full name, and submitting the full name runs it.

## MCP prompts

MCP servers can expose prompts that appear as commands. See [MCP prompts](https://code.claude.com/docs/en/mcp.md#use-mcp-prompts-as-commands) for details.

## See also

* [Skills](https://code.claude.com/docs/en/skills.md): create your own commands
* [Interactive mode](https://code.claude.com/docs/en/interactive-mode.md): keyboard shortcuts, Vim mode, and command history
* [CLI reference](https://code.claude.com/docs/en/cli-reference.md): launch-time flags

</fetched-web-content>
```

---

### 23. Claude

*2026-12-26 23:39:01 IST · saved record 39 · model claude-haiku-5-5*

Tool call: **WebFetch** · call `[TOOL CALL 1108]`

`prompt`:

<!-- copy line=39 part=0 field="input:prompt" bytes=467 fenced=1 -->
```text
Answer from the page with short quotes (under 125 characters each): (1) Can a person without a Claude account open a public shared-chat link? Quote the exact sentence that answers this, or say the page does not address it. (2) What does the recipient see in the public link (snapshot, live chat, can they reply)? (3) Who can create public links, and are there plan restrictions (Team/Enterprise)? (4) How is a public link turned off? If any part was not read, say so.
```

<!-- copy line=39 part=0 field="input-rest" bytes=91 fenced=1 -->
```json
{
 "url": "https://support.claude.com/en/articles/16762437-public-links-for-shared-chats"
}
```

---

### 24. Claude

*2026-12-26 23:39:02 IST · saved record 40 · model claude-haiku-5-5*

Tool call: **WebFetch** · call `[TOOL CALL 1109]`

`prompt`:

<!-- copy line=40 part=0 field="input:prompt" bytes=380 fenced=1 -->
```text
Look only for changelog entries about sharing a session or conversation, share links, the /share command, or copying a conversation for others. For each match, quote the entry text (under 125 characters) and give its version number and date. If none match in this portion, say so plainly. Say whether this portion was read in full or cut off, and at what version the portion ends.
```

<!-- copy line=40 part=0 field="input-rest" bytes=73 fenced=1 -->
```json
{
 "url": "https://code.claude.com/docs/en/changelog",
 "offset": 39946
}
```

---

### 25. Tool result

*2026-12-26 23:39:03 IST · saved record 41*

Tool: **WebFetch** · call `[TOOL CALL 1108]`

<!-- copy line=41 part=0.0 field="result" bytes=10166 fenced=1 -->
```text
Fetched https://support.claude.com/en/articles/16762437-public-links-for-shared-chats from a non-preapproved source (HTTP 200 OK, text/html, 9921 characters).
<fetched-web-content>
Public links for shared chats | Claude Help Center

[Skip to main content](#docs-main)

[![](https://downloads.intercomcdn.com/i/o/lupk8zyo/943325/c8d14176c0425c5008e74ab6f0ec/e857ae2291773374591d56c72f73f35e.png)](/en/)

[API docs](https://docs.claude.com/en/docs/intro)[Release notes](https://support.claude.com/en/articles/12138966-release-notes)[How to get support](https://support.claude.com/en/articles/9015913-how-to-get-support)

EnglishFrançaisDeutschBahasa IndonesiaItaliano日本語한국어PortuguêsPусский简体中文Español繁體中文

English

Search⌘K

*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938300/973c6ca7d4e976daf15ed134dd98/141413.svg)Claude](https://support.claude.com/en/collections/4078531-claude "Claude")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938301/38ac2cf80abb9aeb3af2b9bef14b/141413.svg)Pro, Max, and Ultra plans](https://support.claude.com/en/collections/5953830-pro-max-and-ultra-plans "Pro, Max, and Ultra plans")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938303/bd2bb85ba160e836164722a24249/141413.svg)Team and Enterprise plans](https://support.claude.com/en/collections/9387370-team-and-enterprise-plans "Team and Enterprise plans")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938304/5ffb4feea1e2b255910fc58e99d4/141413.svg)Identity management (SSO, JIT, SCIM)](https://support.claude.com/en/collections/17270717-identity-management-sso-jit-scim "Identity management (SSO, JIT, SCIM)")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938305/82c5bcb41f8e2bd785c0eb70f331/141413.svg)Claude Cowork](https://support.claude.com/en/collections/19667525-claude-cowork "Claude Cowork")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938306/369fee943d6bccaf717f37dc2f67/141413.svg)Claude Code](https://support.claude.com/en/collections/14445694-claude-code "Claude Code")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938307/fa132ef7a8309dae7de43cfb255a/141413.svg)Claude Desktop](https://support.claude.com/en/collections/16163169-claude-desktop "Claude Desktop")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938308/b28bba196793ef62db6f92187ce8/141413.svg)Claude Mobile apps](https://support.claude.com/en/collections/9387080-claude-mobile-apps "Claude Mobile apps")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938309/4becad479ed9755dc0a561a64e19/141413.svg)Claude API and Console](https://support.claude.com/en/collections/5370014-claude-api-and-console "Claude API and Console")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938310/fc1b2b288ad56a87197b85e8d8bc/141413.svg)Connectors](https://support.claude.com/en/collections/15399129-connectors "Connectors")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938311/0ed8318ca7ceb7754cad55808a88/141413.svg)Claude in Chrome](https://support.claude.com/en/collections/18031491-claude-in-chrome "Claude in Chrome")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938314/acd6815491163db4c65734007fac/141413.svg)Claude for Education](https://support.claude.com/en/collections/12630177-claude-for-education "Claude for Education")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938313/7688fef0ae55bbeb469de0fa7556/141413.svg)Privacy and legal](https://support.claude.com/en/collections/4078534-privacy-and-legal "Privacy and legal")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938315/93439536bbfa052d2e231211d48c/141413.svg)Safeguards](https://support.claude.com/en/collections/4078535-safeguards "Safeguards")
    
*   [![](https://downloads.intercomcdn.com/i/hc/icons/v3/lupk8zyo/938316/868fe8577ba4ba9e65d00791433e/141413.svg)Amazon Bedrock](https://support.claude.com/en/collections/4078537-amazon-bedrock "Amazon Bedrock")
    

[All Collections](/en/)[Claude](https://support.claude.com/en/collections/4078531-claude)[Conversation management](https://support.claude.com/en/collections/18031977-conversation-management)Public links for shared chats

Public links for shared chats
=============================

November 20, 2026

Copy for LLM

When you share a chat with a public link, anyone who has the link can view a snapshot of that chat. This article covers who can see it, what's included, and how public links interact with search engines like Google.

Public links are available on Free, Pro, Max, and Ultra plans. Team and Enterprise members can't create public links. For how to share and unshare, see **[Share and unshare chats](https://support.claude.com/en/articles/10593882)**.

What a public link does
-----------------------

*   It shares a snapshot of the chat as of the moment you shared it. Messages you send afterward stay private unless you update the snapshot.
    
*   Anyone with the link can open it. No Claude account is required.
    
*   It's view only. Viewers can't continue the chat.
    
*   Files you attached to the chat are not included.
    
*   If Claude used your linked accounts in Personal Finance, anyone with the link can see any figures from your accounts in your messages and Claude’s responses. They can also see a chart or artifact that Claude made, figures included. Learn more in **[Use Personal Finance in Claude](https://support.claude.com/en/articles/18185620-use-personal-finance-with-claude)**.
    
*   You can turn it off at any time from the "Share" menu, or from **[Settings > Privacy](https://claude.ai/settings/data-privacy-controls)** under **Shared chats**. Once it's off, the link stops working.
    

Can Google or other search engines index my shared chat?
--------------------------------------------------------

We ask them not to. Every shared chat page carries a "noindex" instruction, which is the standard way to tell Google and other search engines not to show a page in search results. We also don't publish a directory or sitemap of shared chats, and each link is a long random string that can't be guessed.

There are things we can't control:

*   **Where the link gets posted.** If you (or someone you sent it to) post the link on a public site like a forum, social feed, or blog, anyone who finds it there can open it.
    
*   **Copies.** Anyone who can view the page can copy, screenshot, or repost what's in it. Third-party archive and scraping services may save their own copy, and those copies aren't governed by our noindex instruction.
    
*   **Every search engine.** Major search engines honor noindex. We can't guarantee every crawler on the internet does.
    

The simple rule: treat a public link as public. If you wouldn't post the contents on the open web, don't put them behind a public link.

Frequently asked questions
--------------------------

### Does someone need a Claude account to open a public link?

No. Anyone with the link can view the snapshot.

### I only sent the link to one person. Is it still public?

Yes. A link sent privately won't land in search results on its own, but whoever has it can forward or post it, and there's no way to limit a public link to specific people.

### One of my shared chats showed up in search results. What should I do?

Turn off sharing for that chat (Share menu > set to Private, or Settings > Privacy > Shared chats). The link stops working immediately, so nobody can click through and read it. Search engines drop dead and noindexed pages on their own recrawl schedule, which can take some time. For Google, you can speed this up with their **[Remove outdated content](https://support.google.com/websearch/answer/6349986)** tool. If a third-party site saved a copy, you'll need to contact that site directly.

### If I turn off a public link, are copies deleted too?

No. Turning it off disables the link on claude.ai. It can't remove copies, screenshots, or archives someone else already made.

### Can Team or Enterprise members create public links?

No. On Team and Enterprise plans, shared chats are only visible to people who are signed in: members of the same organization and, if an admin allows external sharing, people outside it who were invited by email.

Did this answer your question?

Disappointed ReactionNeutral ReactionSmiley Reaction

Related Articles
----------------

*   [Share artifacts](https://support.claude.com/en/articles/9547008-share-artifacts)
*   [Share and unshare chats](https://support.claude.com/en/articles/10593882-share-and-unshare-chats)
*   [Share a chat with specific people](https://support.claude.com/en/articles/16762496-share-a-chat-with-specific-people)
*   [Use Explore to find and make your own artifacts](https://support.claude.com/en/articles/18944521-use-explore-to-find-and-make-your-own-artifacts)
*   [Manage Explore on Team and Enterprise plans](https://support.claude.com/en/articles/18944548-manage-explore-on-team-and-enterprise-plans)

On this page

*   [What a public link does](#h_79236311f7)
*   [Can Google or other search engines index my shared chat?](#h_13cc5f5dd8)
*   [Frequently asked questions](#h_596582b7c4)

[![Claude Help Center](https://downloads.intercomcdn.com/i/o/487548/17213f6a445c8e6e874b1f4b/fad85208982e639d11b9108df895a293.png)](/en/)

*   [Product](https://www.anthropic.com/product)
*   [Research](https://www.anthropic.com/research)
*   [Company](https://www.anthropic.com/company)
*   [News](https://www.anthropic.com/news)
*   [Careers](https://www.anthropic.com/careers)

*   [Terms of Service - Consumer](https://www.anthropic.com/terms)
*   [Terms of Service - Commercial](https://www.anthropic.com/legal/commercial-terms)
*   [Privacy Policy](https://www.anthropic.com/privacy)
*   [Usage Policy](https://www.anthropic.com/aup)
*   [Responsible Disclosure Policy](https://www.anthropic.com/responsible-disclosure-policy)
*   [Compliance](https://trust.anthropic.com/)
</fetched-web-content>
```

---

### 26. Tool result

*2026-12-26 23:39:35 IST · saved record 42*

Tool: **WebFetch** · call `[TOOL CALL 1109]`

<!-- copy line=42 part=0.0 field="result" bytes=41706 fenced=1 -->
```text
Fetched https://code.claude.com/docs/en/changelog (HTTP 200 OK, text/markdown, 1756219 characters, truncated to the first 39946 from character 39946, then a model-extracted summary of the rest; the final 1576327 characters were not read — to read on, call WebFetch again with the same url and offset: 179892).
<fetched-web-content>
e#102304)
* Fixed `claude plugin validate --strict` passing a `commands`, `outputStyles` or `workflows` file in `plugin.json` that never loads because of its extension (anthropics/claude-code#114158)
* Fixed sometimes being signed out after pressing Ctrl+C at startup, or holding it to quit on macOS, while Claude Code was renewing your login
* Fixed the saved login not being picked up at startup on macOS when `CLAUDE_CONFIG_DIR` is set in your own settings
* Fixed Claude Code staying on the Team plan until the next `/login` after an organization moved to Enterprise
* Fixed organization policy and managed settings not loading behind proxies that reset connections sent with `Proxy-Connection: close` or without ALPN
* Fixed Bash commands never running where a login file such as `~/.bash_profile` starts another shell with `exec`, and `module load` and `spack load` failing with "command not found" errors
* Fixed every Bash command in the desktop app's Code tab waiting again for slow login files such as `~/.zprofile`
* Fixed Grep and Glob answering "No files found" when the session's folder, or a network or WSL folder given as `path`, doesn't exist
* Fixed web searches failing when Claude wrote an allowed or blocked site as a URL or with a leading wildcard, such as `*.example.com`
* Fixed WebFetch not saying that it had switched an `http://` address to HTTPS when the site refused the connection (anthropics/claude-code#100990)
* Fixed `@` finding no files after running `/clear` while a large repository was being indexed, or when a folder in the project's `.claude` gives an I/O error
* Fixed background sessions being unable to edit files in a git repository with no commits; they now edit the folder directly until the first commit
* Fixed `ultrathink` being ignored when the prompt starts with a file path
* Fixed `claude install` reporting success when interrupted with Ctrl+C (it now exits with code 130), and `claude doctor` reporting search as OK when the bundled ripgrep fails
* Fixed Claude missing cloud scheduled tasks past the first 20 when listing them
* Fixed `/run-skill-generator` missing an app's existing run skill when started from the root of a monorepo (anthropics/claude-code#81842)
* Fixed the "bash output unavailable" notice blaming another Claude Code process for every failed read (anthropics/claude-code#89161)
* Fixed a subagent with `memory` and `isolation: worktree` leaving an empty memory folder in the parent session's directory (anthropics/claude-code#103308)
* Fixed the sandbox's network prompt going missing after a queued command or message, or a teammate's report, including when several sites were blocked
* Fixed a fullscreen crash when clicking the blocked command, resizing the window or opening a background session while a sandbox prompt was showing
* Fixed `claude agents` cutting long questions to one line, and a background session's second question disappearing after the first was answered
* Fixed instructions meant for Claude showing in the output of commands whose network access the sandbox blocked, and, in the Claude apps, in place of a nested subagent's report
* Fixed washed-out colors in WSL sessions started from Windows Terminal (anthropics/claude-code#96982)
* Fixed links such as `http://localhost:3000` breaking when Chinese, Japanese or Korean text follows the port, and non-English text that Claude copied with `pbcopy` in Claude Desktop pasting garbled
* Fixed vim mode treating a Latin word and the Japanese, Chinese or Korean text next to it as one word (anthropics/claude-code#103206)
* Fixed `/diff` counting an extra blank line for each file Claude created (anthropics/claude-code#93710), and cutting long repository names in its tabs so that they looked the same
* Fixed fullscreen mode scrolling on mouse moves in urxvt after the wheel was turned (anthropics/claude-code#110876), and a blank row under full-width tool summaries (anthropics/claude-code#105395)
* Fixed `/stats` bullets not matching the chart's colors (anthropics/claude-code#85473), and inline code in replies ignoring a custom theme's `permission` color (anthropics/claude-code#73837)
* Fixed VoiceOver skipping some short replies in screen reader mode in macOS Terminal
* Fixed VoiceOver reading only part of the first `/` or `@` suggestion you arrow to in screen reader mode in macOS Terminal
* Fixed VoiceOver not saying the new permission mode in screen reader mode in macOS Terminal, after Shift+Tab or approving a plan or all edits
* Fixed NVDA skipping parts of yes/no questions in screen reader mode on Windows
* Agent teams: Fixed `TaskUpdate` not warning when an agent claims a task that is still blocked (anthropics/claude-code#101029)
* Mods: Fixed a theme set with `$.config.set` not applying until restart, and not showing in the next `$.config.list()` (anthropics/claude-code#102379)
* Mods: Fixed `$.mcp.call` losing `structuredContent`, `_meta` and long results when no hook may redact them (anthropics/claude-code#115958)
* Remote Control: Fixed `/usage`, `/goal`, `/rename` and other commands sent to a terminal session while Claude is working showing their answer only after the turn ended
* Remote Control: Fixed replies appearing only once finished, not as Claude writes them, when telemetry is off (`DISABLE_TELEMETRY` or `DO_NOT_TRACK`)
* Remote Control: Fixed a prompt for a blocked site or command not reaching your other devices when Remote Control connected after it appeared, or staying there after you quit and resumed the session
* Windows: Fixed most cases of scripts failing to move files right after you stopped a command in a slow Git repository (regression in 2.1.348)
* Self-hosted runner: Fixed auto mode sessions moving to an older model behind a gateway that answers their safety check with a 403 (regression in 2.1.352)
* \[VSCode] Fixed an open window starting your MCP servers and running SessionStart hooks as often as once a minute after your login expired
* \[VSCode] Fixed Claude on models before Opus 4.8 sometimes repeating an edit because of an editor error that the edit had already fixed (regression in 2.1.337)
* \[VSCode] Fixed a rejected change in a proposed edit being written to the file when the rest was accepted right after, while the editor was busy
* \[VSCode] Fixed a proposed diff appearing to undo the edit you had just accepted over a slow remote connection, and the permission prompt staying open after you accepted each change with its checkmark
* \[VSCode] Fixed Claude trying again to delete a file that you had taken out of an `rm` command in the permission prompt
* \[VSCode] Fixed Claude not knowing that a file it reads has unsaved changes when they could not be saved or Autosave is off
* \[VSCode] Fixed Manual sessions reopening in another mode during planning or when they hold only slash commands, and quick Shift+Tab presses changing the mode that new sessions start in
* \[VSCode] Fixed selected lines you had removed from the message box coming back after a reload, and a prompt Claude had already received coming back when a hook blocked another one
* \[VSCode] Fixed dictation asking you to sign in after you signed in from another tab or a terminal, and the sign-in screen staying up after you sign in to the same account again from a terminal
* \[VSCode] Fixed the new look ignoring `foreground` and `textPreformat.foreground` from your `workbench.colorCustomizations` (anthropics/claude-code#118110)
* \[Claude Code on the web] Fixed an automatic check often telling Claude to commit and push while it waited for a subagent that was still working

**2.1.352**

December 17, 2026

**Added**

* Added `/code-review --stack` to review a branch and those it is stacked on in one run, with findings grouped by branch. With `--comment`, each finding goes to its own branch's pull request
* Added support in settings files for deny and ask rules on one parameter of an MCP tool, such as `mcp__github__create_pull_request(repo:acme*)`
* Added `pluginRedirects` managed setting: organizations can move users from a plugin to a vetted copy in a marketplace they manage, keeping its enabled state and non-secret options
* Added tabs to `/diff` for your session's repositories, such as one added with `/add-dir`, and `/diff` support for sessions started in a folder that holds several repositories
* Added `sandbox.network.allowLocalPorts` to let sandboxed commands on macOS connect to specific localhost ports
* Added fast mode (`/fast`) on Claude Models on Google Cloud (Anthropic managed), except in Claude Desktop, for Opus 5.5 and the newest Fable; it falls back to standard speed if refused
* Added `OTEL_LOG_TOOL_NAMES` to log MCP, skill and plugin names, without tool inputs, in OpenTelemetry's tool, `skill_activated` and `plugin_loaded` events
* Added Rust to the `/claude-api` skill: in Rust projects, Claude now uses the Anthropic SDK for Rust instead of suggesting cURL
* Added a warning at startup when `CLAUDE_CONFIG_DIR` starts with `~`: it isn't expanded, so each project gets its own config folder
* Added warnings to `/doctor` and `claude doctor` when macOS's file-watching service uses too much memory or your shell is slow to start even without its startup files
* Self-hosted runner: Added log warnings for a broken `managed-mcp.json`, invalid managed settings, `mcpServers` in `settings.json` (ignored there), and a host's MCP server that fails or needs a sign-in
* \[VSCode] Added a warning in the last 3 days before your sign-in expires, with a link to sign in again
* \[Claude Code on the web] Added a warning when the GitHub repository you pick for a cloud session is one your GitHub account may not be able to access or push to
* \[Claude Code on the web] Added a "Skip for now" button to the GitHub step of cloud session setup for some Team and Enterprise members, who before couldn't continue without connecting GitHub
* \[Claude Tag] Added effort control in Slack: mention Claude with `!effort` and a level, such as `!effort xhigh`, to set how hard it works in that thread
* \[Claude Tag] Added path patterns to allowed domains in access bundles, so admins can allow only some paths on a domain

**Changed**

* Updated Claude apps gateway defaults: to stay on an older Opus or Sonnet, set `ANTHROPIC_DEFAULT_OPUS_MODEL` or `ANTHROPIC_DEFAULT_SONNET_MODEL`
* Changed `/code-review` in `claude -p` and VS Code, on Opus 5.5 and Fable below max effort, to look for missed bugs and hide minor findings; `--include-nits` or `--include-pre-existing` shows them
* Changed auto mode to block a recursive delete that its safety check flags even if an ask rule covers it, where you can allow a blocked command; the rule's prompt opens once you allow a retry
* Changed fullscreen scroll acceleration to be off by default in Terminal.app, Ghostty and Rex; set `wheelScrollAccelerationEnabled` to `true` to turn it back on
* Changed commands over a minute old to move to the background when a subagent has a message, on Bedrock, Vertex and Foundry, or with telemetry off (not in `claude -p` or on self-hosted runners)
* Changed `PostToolUse` hooks to see an empty success, with no output, for a command moved this way; `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` avoids this but turns off all background tasks
* Changed Pro, Max and Ultra sessions with custom certificate or TLS settings: some model requests now use paths under `/v1/messages/`. Proxy rules should match the `/v1/messages` prefix
* Changed soon (January 5, 2027 or later): all paid subscriptions behind a proxy or custom CA will send some requests to paths under `/v1/messages/`. Proxy rules should match the `/v1/messages` prefix
* Changed subscriptions to events from MCP servers to no longer end after 30 minutes in Remote Control, VS Code and Claude Desktop sessions
* Changed the folder trust question in `claude remote-control` and `claude ultrareview` to a menu that starts on No
* Changed `claude plugin list --json` to show `${user_config.*}` placeholders for a plugin's `.mcpb` or `.dxt` server, as it does for other plugin servers
* Changed the Artifact tool to publish pages and files of up to 32 MiB, up from 23 MiB
* Changed auto-compact in Claude Desktop's Claude tab on third-party providers to a 500K window on Sonnet 5.5 and Haiku 5.5 (was 1M); admins can set `autoCompactWindow` to change it
* Removed the experimental `CLAUDE_CODE_ENABLE_XAA` sign-in for MCP servers (`claude mcp xaa`, `--xaa`, `oauth.xaa`, `xaaIdp`); these servers now use normal OAuth sign-in in `/mcp`
* Self-hosted runner: Changed (breaking) log text, so update your alerts. `may be severed` and `NOT reaching the child` are gone; look for `WARNING` lines with `NOT delivered` or `never acked`
* Self-hosted runner: Changed (breaking) `EnterWorktree`, with workspace trust, to refuse a submodule or a repository the session didn't start with; use `cd`, or add `--add-dir <path>` in your wrapper
* \[Claude Code on the web] Changed scheduled tasks whose model your organization turned off: a Sonnet task, for example, now usually runs on the newest allowed Sonnet instead of switching to Opus

**6 improvements**

* Improved reliability on recent macOS versions, where pasting text into the terminal could make the system end a session
* Improved `/model` behind a Claude apps gateway: it now shows the Opus, Sonnet and Haiku versions that the gateway offers
* Improved `/mcp` to list a project's `.mcp.json` servers that are pending approval or were rejected, with what to do about each
* Improved auto mode on Bedrock, Vertex, Foundry and gateways: the safety check of a subagent's actions now reads your recent messages
* Improved Node's `fetch` and `https` in the macOS and Linux sandbox: when they can't reach an allowed host, Claude is told to retry with `NODE_USE_ENV_PROXY=1`, which sandbox auto-allow now accepts
* Windows: Improved Grep and Glob speed by reusing one search process, including on Bedrock, Vertex and Foundry; to opt out, set `USE_BUILTIN_RIPGREP=0` with `rg` on `PATH`

**73 bug fixes**

* Fixed Claude in Chrome replacing a page you were filling in more often than before when you asked for another website after `/compact` (regression in 2.1.349)
* Fixed git commands asking every time below a home folder that is a git repository: the prompt now names a command that lets you trust that repository and end the questions (regression in 2.1.349)
* Fixed `builtin: not found` lines in Bash output when `CLAUDE_CODE_SHELL` is a wrapper script that starts a plain `sh` (regression in 2.1.348)
* Fixed Bash commands that set a shell variable, such as `X=1; ls`, briefly asking for permission (or being refused with `-p`) early in a session (regression in 2.1.333)
* Fixed npm updates replacing a working Claude Code with one that doesn't start when the download was cut off
* Fixed headless, SDK and cloud sessions losing their earlier conversation on resume, for example after an empty message or a background job's report
* Fixed a message being lost when you sent it after `/clear` while Claude was working
* Fixed Claude being told that a command or edit was rejected when you pressed Esc after it had started, which could make it do the work twice
* Fixed workflow agents starting over from the beginning after a usage limit reset, or when you resumed the workflow; they can now continue from where they stopped
* Fixed `claude -p` results holding only the last part of Claude's answer, or nothing when the reply ends in thinking (anthropics/claude-code#117290, anthropics/claude-code#117229)
* Fixed removing a worktree deleting the files of a disk or folder mounted inside it (Linux and WSL)
* Fixed `claude purge` deleting the sessions of another project with a similar path, such as `my_app` when purging `my-app`; any memory that the two share is still deleted
* Fixed moving a session to the background, with `←`, `/background` or the exit dialog, losing a conversation that was never saved to disk; the session now stays open and says why
* Fixed a background copy made with `claude --bg --resume <id>` losing its conversation when restarted before its first turn
* Fixed one very long message making every later message fail with "Prompt is too long" on Bedrock, Vertex, Foundry and gateways, and with telemetry off
* Fixed very long sessions' transcripts growing by gigabytes, and resuming slowly, because every compaction saved another list of all tool calls
* Fixed Claude Desktop sessions overwriting the signed-in account in `~/.claude.json`, which could switch a terminal or VS Code session on the same machine to another account or organization
* Fixed being signed out when another program starts Claude Code and stops it right after its first answer, while your login is being renewed
* Fixed skills synced from claude.ai failing with "Unknown skill" after another session renewed the login, and synced plugins disappearing on a computer signed in to two accounts or organizations
* Fixed claude.ai connectors still showing as needing authentication in new sessions after you signed in to them again on claude.ai
* Fixed an expired claude.ai login showing "This session belongs to another account" when a Console key or `ant auth login` profile is also saved
* Fixed an ended subscription being reported as "Your organization has disabled Claude subscription access", or by `/model` as a raw "OAuth authentication is currently not allowed" error
* Fixed some subscription logins showing as "Claude API", and messages blaming your organization for a spend limit or a usage credits setting that is your own
* Fixed Claude apps gateway sessions defaulting to Opus 4.7 and Sonnet 4.6 instead of the newest Opus and Sonnet that the gateway offers
* Fixed the Default, `opus` and `sonnet` models failing every turn when an `ANTHROPIC_BASE_URL` gateway refuses the newest model; turns now move to the previous one
* Fixed `claude --agent` failing on the Claude API, Bedrock, Vertex and Foundry when the agent's `model: opus` (or another family) isn't available; it now steps down to an older model
* Fixed tool calls failing with a missing parameter behind gateways that send a call's whole input at once instead of in pieces (anthropics/claude-code#117301)
* Fixed `CLAUDE_CODE_EXTRA_BODY` failing all prompts when it turns thinking off on a model that allows it, and WebFetch and prompt hooks on one that refuses its `thinking` (anthropics/claude-code#99832)
* Fixed background subagents in the desktop app, VS Code, `claude -p` and the SDK not resuming, after their command or Monitor finished, until the main conversation's first turn ended
* Fixed a subagent refusing to continue after Claude stopped it, because it was told you had rejected its command
* Fixed programs started by a stopped subagent staying alive, and a subagent's result getting lost after another agent messaged it, on Bedrock, Vertex and Foundry, or with telemetry off
* Fixed a stopped teammate still running its queued tool calls
* Fixed sessions still showing as needing input after you answered Claude's question while a background agent was running
* Fixed cloud sessions starting a turn by themselves right after you press Stop because a notification was waiting; it is now read after your next turn
* Fixed Remote Control messages going unanswered while the `/remote-control` dialog was open, and file links in Claude's replies not opening over Remote Control after Claude changed into a subfolder
* Fixed wake-ups that Claude schedules for itself often running as a `/loop` that nobody started
* Fixed `/goal` running past a turn limit such as "or stop after 20 turns", or stopping short of it
* Fixed plan mode asking you to approve a blank plan when Claude hadn't saved the plan to its file, and losing a picture pasted into the approval prompt when you approved the plan
* Fixed a plan approved with "clear context" starting without Claude being told its working directory, model, tools, agents and skills
* Fixed the first turn after `/goal`, a `!` command or an MCP prompt starting without plan mode's instructions
* Fixed `/compact` and auto-compaction erasing the messages on screen in the classic renderer; they now stay in scrollback, except in screen reader mode
* Fixed the spinner and elapsed time freezing in fullscreen on macOS and Linux after a file edit or after scrolling away and back
* Fixed the `/` menu closing when typing a command or skill name with accented, Japanese, Chinese, Korean or Cyrillic letters
* Fixed letters going missing after some emoji, and background sessions redrawing the whole pane at every small change, in tmux 3.7
* Fixed an unknown-command error repeating in a loop after `source ~/.zshrc` or `source ~/.bashrc` when mise is set up
* Fixed Grep on macOS repeating a finished search, and sometimes losing its matches, when a file in the folder is stored only online
* Fixed built-in tool calls being refused when a `PreToolUse` hook in managed settings returned `updatedInput` with a field the tool doesn't have
* Fixed plugins enabled by server-managed settings loading without their MCP servers, skills or agents in VS Code and the desktop app when those settings weren't cached
* Fixed server-managed `autoCompactWindow` being ignored in sessions that start without cached managed settings; running sessions now also follow changes to a managed window
* Fixed `/reload-plugins` not restarting a plugin's local MCP server that had failed to start, and mouse clicks not moving the cursor in a plugin's input field (anthropics/claude-code#116701)
* Fixed `/sandbox exclude` being refused when `--settings` turns the sandbox on (anthropics/claude-code#98592), and `claude doctor` printing nothing when a macOS sandbox blocks the Keychain
* Fixed Claude repeating a connector's action, such as sending an email, when a new message from you cut it off
* Fixed Claude still saving memories in a conversation resumed with auto-memory turned off by `CLAUDE_CODE_DISABLE_AUTO_MEMORY` or `--safe-mode`
* Fixed Claude not seeing why a command was flagged after you answer No to a dangerous `rm`, or to auto mode's prompt after repeated blocks, on Opus 5.5 and later models
* Fixed `claude -p --input-format stream-json` failing with "This model does not support assistant message prefill" when a user message with empty `content` followed a reply
* Fixed `claude setup-token` printing its token with a line break in narrow terminals, which made a copied token fail to sign in
* Windows: Fixed conversation history losing messages when antivirus, backup or sync software briefly locked the transcript file
* Windows: Fixed programs such as `tail`, `grep` and dev servers running on after a Monitor or `npm run` was stopped
* Windows: Fixed Glob and Grep finding nothing for a pattern such as `src/*.ts` when searching a folder below the working directory
* Windows: Fixed rows shifting one column further left on each line after opening a background session, until the window was resized
* \[VSCode] Fixed "string not found" after changing a proposed edit of text with direction marks, such as Hebrew or Arabic (regression in 2.1.349)
* \[VSCode] Fixed a session leaving Manual mode when reloaded or reopened after another mode was picked in a different session
* \[VSCode] Fixed code typed into a leftover tab of a proposed edit, such as one opened from Search, being lost when you saved it; that tab is now read-only
* \[VSCode] Fixed a proposed edit being rejected and your own changes to it lost when you clicked Claude Code's terminal tab, then closed the diff tab and chose Save
* \[VSCode] Fixed some prompts being lost when the window reloaded while Claude Code was starting, and the "stopped responding" notice hiding unsent text
* \[VSCode] Fixed a chat that stopped at the usage limit starting a turn by itself after the window reloaded
* \[VSCode] Fixed chats failing to start with "toUpperCase is not a function" when certain other extensions are installed (anthropics/claude-code#116393)
* \[VSCode] Fixed a false "Diffs didn't load" warning, and a false plugin warning on tool calls, after a remote window was minimized
* \[Claude Code on the web] Fixed editing a message, Rewind and side chats often failing in cloud sessions that had stopped while idle; they now usually start the session again
* \[Claude Code on the web] Fixed some cloud sessions starting with repositories missing when the first clone was interrupted; the session now usually clones them again
* \[Claude Code on the web] Fixed an MCP server's form, which asks for your input, disappearing when you reload a cloud session's page, or not showing if you open the session while it waits
* \[Claude Code on the web] Fixed some cloud sessions looking idle in the sidebar while Claude waited for a build or test run it had started in the background
* \[Code Review] Fixed some new pull requests never getting a review when Claude didn't receive the notice that they opened; a label, reviewer or edit soon after can now start one

**2.1.351**

December 16, 2026

* Bug fixes and reliability improvements

**2.1.350**

December 16, 2026

* Bug fixes and reliability improvements

**2.1.349**

December 16, 2026

**Added**

* Added subscribing to events from MCP servers (opt-in beta on Pro, Max and Ultra). See [https://code.claude.com/docs/en/mcp](https://code.claude.com/docs/en/mcp.md), and share feedback at [https://github.com/anthropics/claude-code/issues](https://github.com/anthropics/claude-code/issues)
* Added Claude Platform, a built-in plugin that searches the Claude API docs as you build, on Pro, Max and Ultra in interactive terminal sessions; turn it off in `/plugin`
* Added a sign-in prompt when an MCP server or a claude.ai connector asks for authentication during a tool call
* Added `CLAUDE_CODE_WEB_SEARCH_MODEL` to choose the model that runs web searches and summarizes the results
* \[VSCode] Added a `full` option to the `claudeCode.transcriptWidth` setting, which lets the chat fill the panel in the new look
* \[VSCode] Added a one-time notice when `~/.claude/CLAUDE.md` no longer loads because `CLAUDE_CONFIG_DIR` is set

**Changed**

* Changed the sandbox's network prompt: a command to a site you haven't allowed now fails at once; a card asks after the turn. `Ctrl+X O` allows it this session, `Ctrl+X Y` always, and Claude retries
* Changed the default limit on subagents running at once in a session from 20 to 64, or 32 with 4 GB of memory or less; set `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` to choose another
* Changed commands with a long `sleep` to run instead of being blocked, now on every provider; they move to the background at their timeout, or when you send a message
* Changed `PostToolUse` hooks to get little or no output from a command with `sleep` that moves to the background; `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` avoids this but turns off all background tasks
* Changed interactive sessions to stop loading uninstalled plugins from a project's `enabledPlugins` when its `extraKnownMarketplaces` are set up. Install them, or run `/reload-plugins`
* Changed startup to stop downloading a plugin from your own `enabledPlugins` when only the project declares its marketplace or the project sets custom environment variables; run `claude plugin install`
* Changed sandboxed sessions on macOS and Linux to run shell startup files in an empty folder: project-only aliases and functions don't load, nor variables in Claude Desktop (set `env` in settings)
* Changed sandboxed sessions to ask before a Bash command that sets a variable runs outside the sandbox, or refuse it in `claude -p`, if your shell reads a startup file like `.zshenv` for every command
* Changed sandbox paths that end in a space on macOS, Linux and WSL: `allowRead` and `allowWrite` open only that exact name, so remove stray spaces from them
* Changed prompt suggestions in cloud sessions, the desktop app and VS Code to appear less often after 8 turns in a row started by background tasks, saving usage until you're back
* Changed `/design-sync` to publish only to Design System artifacts, now that standalone Claude Design has closed
* Changed Claude's `git status`, `diff` and `log` to ask first, except in auto mode, where you trust only a folder inside the repository; trust its top folder, or use `--add-dir ~` if it's your home
* Windows: Changed auto mode to assume you have uncommitted work when `git` comes from Cygwin or MSYS2. To let it check, put Git for Windows first on `PATH`
* Removed `/design-login`, `/design consent` and `/design revoke`, now that standalone Claude Design has closed
* Self-hosted runner: Changed (breaking) sessions without workspace trust to ignore a repository's agent named like a built-in one, such as `Explore`, along with its tool and turn limits; rename it
* Self-hosted runner: Changed `--release-idle-session-min` to also release a session that waits at a nested subagent's permission prompt; save uncommitted changes in a `post-session` hook
* \[VSCode] Changed Claude in Chrome, when it's enabled by default, to follow the session's permission mode: auto and bypass mode no longer ask before browser actions
* \[VSCode] Changed the plan tab to follow the `claudeCode.transcriptWidth` setting in the new look, so plans can be wider than before

**5 improvements**

* Improved auto mode, when connected to Anthropic directly, to also ask you about a command it blocked in a subagent, once the subagent has finished
* Improved cloud, `-p` and Agent SDK sessions: when a background command reaches its two-hour limit, Claude can now keep waiting for a long job, or resume it
* Improved background commands that are stopped because memory runs low: Claude can now restart one to keep waiting for something or to resume a job
* Windows: Improved how fast Claude Code starts after the computer restarts (x64)
* \[VSCode] Improved Autosave to also save a file before Claude reads it with simple shell commands such as `cat` or `head`, and before some `sed` edits

**58 bug fixes**

* Fixed Bash commands over 10,000 characters being blocked or asked about because a quoted heredoc, such as a commit message, mentions a command in your `deny` or `ask` rules (regression in 2.1.347)
* Fixed messages failing on Amazon Bedrock and Google Cloud's Agent Platform when no Opus model was available and `deniedModels` blocked Sonnet (regression in 2.1.348)
* Fixed `$PWD` in double-quoted shell aliases expanding to `/` with the sandbox on (macOS and Linux). It's now an empty folder; for the current folder, use single quotes (regression in 2.1.348)
* Fixed auto mode and plan mode asking about ordinary shell commands when `permissions.blockReadsOutsideWorkingDirectories` is on. Auto mode's classifier now decides; `Read` still refuses outside files
* Fixed a resumed session sometimes running a command or edit again after Claude Code was killed or crashed in the middle of a reply: Claude is now told that it may have run already
* Fixed Claude Code turning written unicode escapes such as `\u00e9` into characters in files, edits and commands
* Fixed Claude replacing a long conversation with a summary on your return after you had turned idle compaction off (anthropics/claude-code#108089)
* Fixed Claude overwriting an edit that you had saved in a small file when you @-mentioned other lines of that file, in a resumed session or after a formatter hook ran
* Fixed sessions forked in VS Code or with the Agent SDK's `forkSession()` losing earlier messages after a very long message
* Fixed lines missing on screen outside fullscreen when a reply was retried after an API error, or arrived while `Ctrl+O` or a tall panel such as `/status` was open
* Fixed text typed while the rewind menu is open getting lost or moving the menu's selection: it now closes the menu and goes into the prompt
* Fixed several lines pasted into an answer to Claude's question showing as one line with `�` between them
* Fixed the IDE's open file or selected lines disappearing from the prompt when MCP servers reloaded in the background
* Fixed Claude sometimes applying a queued request to a file that you opened in the IDE after sending the request
* Fixed Claude sometimes ignoring a request typed right after a pasted email that ends in a quoted line, in the desktop app and VS Code (regression in 2.1.347)
* Fixed Ctrl+C at an idle prompt stopping background agents for good: Claude can now resume them when you ask, also after `claude --resume`
* Fixed subagents losing a very large starting prompt to auto-compaction, and a `/login` to another account resetting a 400K auto-compact window to 1M
* Fixed subagents being unable to stop the background agents they started
* Fixed subagents mixing up facts between web pages that they fetched at the same time
* Fixed cloud session restarts leaving background agents stopped if you had written to Claude since they started, and making nested agents and forked skills start over
* Fixed a skill with `context: fork` sometimes returning "Skill execution completed" or "Command completed" instead of its last text in `-p`, SDK, VS Code, desktop app and cloud sessions
* Fixed skills and agents not loading from trusted folders listed in `permissions.additionalDirectories` in `.claude/settings.local.json`
* Fixed `--fork-session` copies working on the original session's `/goal` while the original is still open; the goal now stays with the original, and you can set one in the copy
* Fixed an MCP server losing all its tools when one tool is malformed, on Bedrock, Vertex and Foundry, with API keys, and with servers on the newest MCP protocol
* Fixed MCP sign-in not asking for the scope that the server names, which could give a token that the server then refused
* Fixed a plugin's `.mcpb` or `.dxt` MCP server failing to start when its manifest leaves out `args`
* Fixed `claude plugin test` losing the end of a long report, which could hide the totals or show passing tests as failed (anthropics/claude-code#103055, anthropics/claude-code#109252)
* Fixed `claude plugin validate` not warning about marketplace entries whose `hooks` is a file path or array, which never load
* Fixed sandboxed Monitor tool commands always asking for permission when `sandbox.autoAllowBashIfSandboxed` is on. They now follow Bash's permission rules, and can still ask in a few cases
* Fixed `-p` and SDK sessions losing a tool call when a `PreToolUse` hook deferred several in one response; the first stays deferred, and Claude is told to retry the others
* Fixed `claude -p --resume` running a tool call that a hook had deferred but giving Claude an error instead of its result, when the same reply had made other tool calls
* Fixed `/web-setup` uploading an expiring GitHub CLI token that cloud sessions can't renew. It now opens the web page for connecting GitHub instead
* Fixed a scheduled task's cloud run being shown as failed after you cancelled it
* Fixed Team and Enterprise members with a payment past due, an ended plan or no Claude Code seat being told that their organization had disabled Claude Code
* Fixed `/code-review` saying nothing about a mistyped flag such as `--fixx`; it now names the flag and lists the valid ones
* Fixed background sessions and agent view suggesting a restart that doesn't apply an update; they now name the `claude respawn` command that does
* Fixed OpenTelemetry `api_request` events missing for stopped and retried replies, billed auto mode checks, background requests and startup checks; `request_status` marks a reply that ended early
* Fixed `cost_usd` on an OpenTelemetry `api_request` event including earlier tries; each try now has its own event, so add up every event for a total
* Fixed OpenTelemetry metrics leaving out background requests and replies cut off at a Claude apps gateway, and `llm_request` spans leaving out the tokens of retried, failed and stopped replies
* Fixed some Claude Desktop sessions sending telemetry without the `OTEL_RESOURCE_ATTRIBUTES` from managed settings
* macOS: Fixed a repeated permission dialog about `rm` on managed Macs that block programs in the home folder (regression in 2.1.347)
* macOS: Fixed a MacBook with its lid closed sending the same long request again at each short wake, which used up usage overnight and then failed the turn
* Linux: Fixed dev servers and other programs stopping with "No space left on device" because Claude Code had used up the system's file watches
* Linux: Fixed `pgrep -f X` loops never ending, and `kill $(pgrep -f X)` ending Claude Code, in `claude -p "Run X"`, on systems whose `pgrep` has `--ignore-ancestors`
* Remote Control: Fixed slash commands sent from the web or mobile app while Claude is working being read as plain text instead of running when the turn ends
* \[VSCode] Fixed text pasted after a click in the chat being lost behind a permission prompt, where pressing Enter then approved the request
* \[VSCode] Fixed a side bar chat without Remote Control coming back blank, and its task stopping, when the window reloaded or extensions restarted over 10 minutes into a task that Claude was working on
* \[VSCode] Fixed a session not being reopened, and losing its draft, after its tab or side bar was hidden while it loaded
* \[VSCode] Fixed a subagent's work being lost when you answer No to its permission request
* \[VSCode] Fixed the sign-in page coming back at every message after an Anthropic Console sign-in with several chats open in the side bar
* \[VSCode] Fixed the sign-in screen sometimes opening no browser after your sign-in was revoked, when your company requires a specific organization
* \[VSCode] Fixed claude.ai connectors missing from the session you sign in from
* \[VSCode] Fixed the MCP servers dialog giving no reason when a server didn't load because of a mistake in its config, such as a missing `type` or invalid JSON in `.mcp.json`
* \[VSCode] Fixed the first skill or command added to a project or home folder missing from the slash menu of new side bar sessions
* \[VSCode] Fixed the @-mention list hiding nested folders such as `src/lib` when only the top-level `lib` is excluded, and ignoring a folder's own `files.exclude` in multi-root workspaces
* \[VSCode] Fixed extra tabs and duplicate copies when you click a cloud session again while it loads or after it failed to open
* \[VSCode] Fixed the Plugins dialog offering no Install button for a plugin that is installed only for another project
* \[Claude Code on the web] Fixed Claude missing the end of a failed command's output when the command printed more than 30 KB

**2.1.348**

December 15, 2026

**Added**

* Added `attachments` to the input of `UserPromptSubmit` hooks: the images and documents sent with the prompt, with a file path for each image
* Added keys to select text and open links in fullscreen mode: `Shift+Left` at an empty prompt shows a cursor to select from, and `Ctrl+]` opens the link under it
* Added `CLAUDE_CODE_RESTORE_CONFIG_FROM_BACKUP`: with it set, `claude -p` restores a damaged `~/.claude.json` from its newest good backup instead of exiting
* Added a warning on stderr when `claude -p` continues although a managed hook couldn't run, timed out or returned invalid JSON (on Windows, only with text output in a terminal)
* Added a note field to permission prompts in screen reader mode. Select an option, then press Tab
* Windows: Added a check that refuses an `rm` of your home folder typed directly in a Git Bash command, though not one in a script, `bash -c` or PowerShell
* Self-hosted runner: Added orchestrator metrics that show when every `spawn-runner` hook slot is busy, and failures that could not be reported to Anthropic
* \[VSCode] Added files that Claude changes with Bash commands in auto or bypass permissions mode to Review Session Changes (Git repositories only)
* \[Claude Code on the web] Added a Copy conversation button to some cloud and Remote Control sessions, offered when copying a long one misses some messages
* \[Claude Code o

[The verbatim page text stops here, 79892 of 1756219 characters in; re-fetching this URL at the same offset returns the same split. What follows is a model-extracted summary, for your request, of the remaining 1676327 characters (its final 1576327 characters were not read at all).]
**Matches:** None explicitly about sharing a session, share links, or `/share`. The closest match is a bug fix about copying a session to another account:

- **Top section, version and date not shown** (its header is cut off, but it sits above 2.1.347, dated December 14, 2026). Bug fix: "…after `/branch` or after copying a session to another account"

**Borderline:**

- **2.1.347 (December 14, 2026)**, Added: "`/desktop` asks before it copies your session to Claude Desktop." This copies your own session to another app, not to other people.

**Near misses, not matches:**

- **2.1.339 (December 7, 2026)**, Added: "Added Copy session ID to the session menu for cloud and Remote Control sessions." This copies an ID, not a conversation.
- **2.1.339 (December 7, 2026)**, Fixed: "Fixed `/add-dir`, `/cd` and `/export` not accepting a quoted or dragged-in path." This concerns path input, not sharing.

**Coverage:** This portion was cut off. It ends partway through the improvements list of **2.1.337 (December 4, 2026)**, at "Improved key hints i." The rest of 2.1.337 and all earlier versions were not read.
</fetched-web-content>
```

---

### 27. Claude

*2026-12-26 23:41:09 IST · saved record 48 · model claude-haiku-5-5*

<!-- noreasoning line=48 part=0 -->
> **Reasoning not available:** this block was saved without readable text.

---

### 28. Claude

*2026-12-26 23:41:17 IST · saved record 49 · model claude-haiku-5-5*

Tool call: **SubagentHandback** · call `[TOOL CALL 1110]`

`message`:

<!-- copy line=49 part=0 field="input:message" bytes=7427 fenced=1 -->
```text
All five requested pages loaded (HTTP 200). I read them in full except the changelog, which I read only in part (see the end). I also read two pages they linked to, because they answer the questions: https://code.claude.com/docs/en/share-sessions (linked from the cloud and Remote Control pages) and https://support.claude.com/en/articles/16762437-public-links-for-shared-chats (linked from the chat-sharing article). Where the tool's auto-summary disagreed with the verbatim text, I used the verbatim text. The summaries missed `/export`, the `/share` alias, and the cloud page's "Share sessions" section.

A. Local session sharing
- No command on these pages creates a share link for a plain local terminal or VS Code session. Share links are described only for cloud and Remote Control sessions: "You can share a cloud session or a Remote Control session with a link so that other people can read the conversation." (https://code.claude.com/docs/en/share-sessions)
- /share: there is no separate /share row. It is an alias of /bug: "Report a bug or share your conversation." with "Alias: `/share`." It sends a report, not a link: "When you're signed in to Anthropic on a first-party connection, the report goes to Anthropic" (https://code.claude.com/docs/en/commands)
- /export: "Export the current conversation as plain text." With a filename it writes to that file. "Without, opens a dialog to copy to clipboard or save to a file." It produces a local text copy, not a link (https://code.claude.com/docs/en/commands).
- The only "share link" in the command table is for /team-onboarding, which "can also return a share link teammates can open directly in Claude Code." That applies to a generated onboarding guide, not to a session (https://code.claude.com/docs/en/commands).
- Inference: a local session becomes linkable only by running Remote Control (see C). The share page says nothing about sharing a session that is not running Remote Control.

B. Cloud sessions on claude.ai/code (https://code.claude.com/docs/en/share-sessions and https://code.claude.com/docs/en/claude-code-on-the-web)
- How: "Then select **Share** at the top of the session, choose **Team** or **Public**, whichever your plan offers, select **Copy link**, and send the link."
- Visibility: on Max, Ultra and Pro, "Visibility options: **Private** and **Public**." On Team and Enterprise, "Private" and "Team."
- Sign-in: on Max, Ultra and Pro, "anyone who has the link and is signed in to claude.ai may be able to open a session you share." On a Team link, a recipient who "isn't signed in to claude.ai or is outside your organization" can't open it.
- Viewers see later messages too: "Recipients also see messages added to the session after you shared, until you stop sharing."
- Stopping: "set its visibility back to **Private**."
- Pro/Max repository toggle: "the **Require repository access to view your shared sessions** toggle is off by default."
- Limits: "you can't share the session" applies to a cloud session connected to a folder on your computer (claude-code-on-the-web, "Use a folder on your computer" section). On Team and Enterprise, a session that uses uploaded code can't be shared. Team/Enterprise owners must turn on "Share cloud sessions."
- Cloud sessions are available on "Pro, Max, Ultra, and Team plans" (claude-code-on-the-web).

C. Moving a local session to claude.ai, and sharing Remote Control sessions
- Upload or move: none of these pages describes uploading a local session's history. Cloud handoff is one-way: "you can't push an existing terminal session to the cloud" (claude-code-on-the-web). `claude --cloud` "creates a new cloud session for your current repository," and the repository bundle upload is repository code, not conversation history.
- Closest route: /remote-control (also `--remote-control`, the VS Code and Desktop app commands). "This starts a Remote Control session that carries over your current conversation history" (https://code.claude.com/docs/en/remote-control). It stays local: "Remote Control sessions run directly on your machine." While connected, "the session transcript ... is stored on Anthropic servers."
- Plans: Remote Control is for "Pro, Max, Ultra, Team, and Enterprise plans. API keys are not supported."
- Sharing a Remote Control session: yes, by link, using the same share flow as B. Public on Pro/Max/Ultra, Team on Team/Enterprise (share-sessions). Recipients can see "files outside the folder you started the session in" that Claude read on your computer.
- Caveats: Auto-connect "grants no one else access" (remote-control). That refers to the default auto-connect setting, not to sharing. If a connected session has a share link and you run /resume or /teleport, Remote Control disconnects, because "People with the link would otherwise see that conversation." Where Trusted Devices is on, "view or steer Remote Control sessions from claude.ai" requires a verified device. The page does not say how this applies to link recipients.

D. claude.ai chats (https://support.claude.com/en/articles/10593882-sharing-and-unsharing-chats)
- How: "Click "Share" in the upper right corner of your chat." If it isn't there, use the "···" menu next to the title and select "Share session" or "Share chat." Then click "Copy link."
- Account: no account is needed to open a public link: "Anyone with the link can open it. No Claude account is required." (https://support.claude.com/en/articles/16762437-public-links-for-shared-chats)
- What viewers get: a snapshot that is "view only. Viewers can't continue the chat." Messages sent after sharing "stay private unless you update the snapshot."
- Plans: "Public links are available on Free, Pro, Max, and Ultra plans." "Team and Enterprise members can't create public links."
- Unsharing: change the visibility from "Public" to "Private," or use Settings > Privacy > Shared chats.
- The support article notes that "Sharing a Claude Code cloud session works differently: people with the link also see messages added later and tool output."

Changelog (https://code.claude.com/docs/en/changelog), coverage limited
- I read verbatim from 2.1.358 (December 24, 2026) through part of 2.1.348 (December 15, 2026). No entry is about sharing. The nearest is 2.1.348: "Added a Copy conversation button to some cloud and Remote Control sessions." That copies text and does not share it.
- The tool's summary (not verbatim) covered roughly 2.1.348 to 2.1.337. It reported no share entries. It mentioned 2.1.347, "/desktop asks before it copies your session to Claude Desktop," which moves your own session to Desktop, not to others. Treat this as unverified.
- Not read: about 1.5M characters of earlier entries. I could not establish when session sharing was introduced. The only version pointer I found is on the Remote Control page: "The share link check requires Claude Code v2.1.324 or later." I did not locate its changelog entry.

URLs read: https://code.claude.com/docs/en/claude-code-on-the-web, https://code.claude.com/docs/en/commands, https://code.claude.com/docs/en/remote-control, https://code.claude.com/docs/en/share-sessions, https://code.claude.com/docs/en/changelog, https://support.claude.com/en/articles/10593882-sharing-and-unsharing-chats, https://support.claude.com/en/articles/16762437-public-links-for-shared-chats. Support pages are from a non-preapproved source, so I kept quotes short and paraphrased the rest.
```

<!-- copy line=49 part=0 field="input-rest" bytes=2 fenced=1 -->
```json
{}
```

---

### 29. Tool result

*2026-12-26 23:41:17 IST · saved record 50*

Tool: **SubagentHandback** · call `[TOOL CALL 1110]`

<!-- copy line=50 part=0.0 field="result" bytes=61 fenced=1 -->
```text
{"success":true,"message":"Report delivered to your caller."}
```
