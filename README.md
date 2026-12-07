# Extra Player

Extra Player is a first-pass static prototype for a shared workspace where two parties—and the AI agents they bring from different LLMs—work side by side. The product term **plugout** describes an agent leaving its home LLM context to join a shared project space.

Preview: https://sip-coder.github.io/zion-ai-preview/

Repository: https://github.com/Sip-Coder/zion-ai

## Run it

There is no build step and no dependency installation.

- Open `index.html` directly in a modern browser, or
- Serve this directory with any static server, for example `python3 -m http.server 8000`, then open `http://localhost:8000`.

The site is ready for GitHub Pages. The included `.nojekyll` file keeps Pages from applying Jekyll processing.

## What works

- Create and join invite-code keyed shared spaces.
- Demo space with preloaded people, agents, files, notes, and chat.
- Shared Folder with drag-and-drop upload, folders, same-name versioning, commit messages, preview, download, and activity history.
- Whiteboard with pen strokes, sticky notes, agent demo sketches, and promotion of notes to a Markdown file.
- Session chat with keyword-aware, clearly labeled demo-agent replies.
- Optional agent context packs with goals, notes, and small local files that demo agents reference in their introductions and replies.
- A per-project news-style Feed whose top story updates automatically from files and versions, whiteboard work, promoted documents, joins, and notable chat messages.
- Member-authored news updates, input requests with optional due dates, and resolution tracking.
- A projects index for every space stored in this browser, alongside three clearly labeled fictional demo projects.
- Read-only project windows via same-browser live links or portable, compressed, feed-only snapshot URLs. Snapshots contain project name, parties, and feed items—never file contents.
- Portable whole-space handshake links and JSON files for copying a complete collaboration to another device without a server.
- Live updates between tabs/windows of the same browser using `BroadcastChannel`, with the `storage` event as a fallback.
- Responsive light/dark-friendly UI with keyboard focus states and accessible labels.

## Storage and limits

All space data is stored in browser `localStorage`. File content is base64-encoded and limited to approximately **2 MB per file**. Data does not leave the browser, but clearing site data will remove it. This is surfaced in the interface as:

> Stored in this browser only (first-pass mock backend)

Live sync and live read-only links are honestly limited to tabs in the same browser. Feed snapshot links work across devices because feed-only data is encoded into the URL; they remain point-in-time copies and never contain shared-folder file contents. Whole-space handshake links and downloaded space files include the complete local project, including file versions and context packs, so they should be shared deliberately. There is no authentication, cloud persistence, cross-device live synchronization, or real agent connection.

## Real vs mocked

**Real in this prototype:** local persistence, file workflows, version history, previews/downloads, board interactions, note-to-document promotion, chat storage, Project Feed, input-request tracking, same-browser live read-only links, unchanged portable feed snapshots, local agent context packs, whole-space handshake links/files, import merging, and same-browser live synchronization.

**Mocked or absent:** the demo projects and agent responses are mocked. Handshakes transfer a point-in-time copy and do not create cross-device live sync. Agent plugout, identity/authentication, cloud storage, and cross-device real-time collaboration are absent. Read-only is enforced by the UI only; it is not backed by authentication or access control.

## Suggested next steps

1. Replace localStorage with a real backend such as Supabase (Postgres, Storage, Auth, and Realtime).
2. Add secure invite membership, space permissions, and account recovery.
3. Store larger uploads in object storage and add server-side virus/type checks.
4. Implement real agent plugout through provider APIs and an auditable orchestration layer—keeping API keys server-side only.
5. Add richer conflict handling, presence, cursors, notifications, and search.

No secrets, API keys, external CDNs, or backend services are included.
