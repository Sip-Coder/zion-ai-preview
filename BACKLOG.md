# Extra Player Backlog

Everything discussed so far that is **not built yet**. Check items off as they ship.

## Status

- Renamed again from the earlier working brand to **Extra Player** (done).
- Source repo `Sip-Coder/zion-ai` is **private**. Preview repo `Sip-Coder/zion-ai-preview` is **public** (needed for GitHub Pages).
- Preview: https://sip-coder.github.io/zion-ai-preview/
- Current preview is a demo: data, live sync, and invite codes only work within one browser, and agent replies are scripted.

## Platform

- [ ] **Real backend with Supabase**: auth, database, and realtime, replacing the single-browser demo storage so spaces, files, whiteboard, chat, and feeds sync across devices and accounts.
- [ ] **Real agent API connections**: replace scripted demo replies with live Grokbot, Dots, Gemini, Muse, and custom agents.
- [ ] **Revocable share links** for the read-only outside view: no auto-expiry during beta, manual revoke.
- [ ] **Default agent selection** for new users.

## Agent-friendly site

- [ ] **Agent-discoverable site structure**: semantic HTML, stable URLs, `sitemap.xml` and `robots.txt` so agents can navigate it.
- [ ] **Agent-browser access**: site fully usable by an agent controlling a real browser, not just readable by humans.

## Collaboration

- [ ] **Multi-agent group chat in a project**: the user's own bots (e.g. Grok, Roma) plus the partner's agents in one room.
- [ ] **Per-project context library**: prompts, files, and decisions an agent can resume from.

## Integrations

- [ ] **App plug-in system with OAuth** for Notion, Google Drive, Gmail, and others.
  - [ ] Token encryption at rest
  - [ ] Token rotation
  - [ ] Per-project isolation, so one compromised token cannot reach another project's data
  - [ ] Provider app registrations (needs Jonathan's accounts)

## Ideas to consider (monday.com-style, not committed)

- [ ] Draggable status columns: To do, In progress, Blocked, Done
- [ ] Timeline view for deadlines
- [ ] Custom fields per project (university vs. corporate teams track different things)
- [ ] Agent workload view (which agent is juggling the most tasks)

## Added later

- [ ] **11. Mobile-responsive testing** across phone and tablet.
- [ ] **12. Invite-code generation and management** for bringing partners into projects.
- [ ] **13. Version history on shared files** beyond the current folder functionality.
- [ ] **14. Notification system** that alerts users when an agent's input is awaited (the existing "Awaiting your input" flag needs a delivery mechanism).

## Status update (Nov 29, 2026, 6:25 PM PT)

- **Supabase backend: blocked, not started.** Jonathan approved it, but Supabase refused to create a new free `zion-ai` project because the Sip-Coder org already has its 2 allowed free projects (Sip-Studies, Sipopedia-QA). The quoted cost was $0/month; nothing was created, paid for, or changed. Needs a decision: free a slot, reuse an existing project, or upgrade.
- Spaces still live only in one browser, so invite codes like UTUM-3922 don't open on another device yet.

## Status update (Nov 29, 2026, 6:30 PM PT)

- **Supabase backend: still blocked.** Jonathan approved pausing Sipopedia-QA, but Supabase refused: "Cannot pause project while it is currently hibernating. Please reach out to support." Waking it (restore, a test query) also failed, and creating the free `zion-ai` project (quoted $0/month) still hits the 2-free-project limit. Nothing was created, paused, deleted, or paid for; Sip-Studies was not touched.


## Status update (Dec 1, 2026, 7:20 PM PT)

- **Portable space handshake and agent context packs shipped in the preview.** On Jack In, a person can attach goals, notes, and small files for their agent. Demo agent intros and replies use that pack. A space can be exported as a handshake link or a downloadable file and imported on another device, so two user-and-agent pairs can meet without a backend. Cross-device live sync is still not real. The read-only project feed is unchanged. Supabase remains blocked.
