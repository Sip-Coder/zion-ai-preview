# Tandem (placeholder working name)

Tandem is a first-pass static prototype for a shared workspace where two parties—and the AI agents they bring from different LLMs—work side by side. The product term **plugout** describes an agent leaving its home LLM context to join a shared project space.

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
- Live updates between tabs/windows of the same browser using `BroadcastChannel`, with the `storage` event as a fallback.
- Responsive light/dark-friendly UI with keyboard focus states and accessible labels.

## Storage and limits

All space data is stored in browser `localStorage`. File content is base64-encoded and limited to approximately **2 MB per file**. Data does not leave the browser, but clearing site data will remove it. This is surfaced in the interface as:

> Stored in this browser only (first-pass mock backend)

Live sync is honestly limited to tabs in the same browser. There is no authentication, cloud persistence, cross-device synchronization, or real agent connection.

## Real vs mocked

**Real in this prototype:** local persistence, file workflows, version history, previews/downloads, board interactions, note-to-document promotion, chat storage, and same-browser live synchronization.

**Mocked:** agent reasoning and responses, agent plugout, identity/authentication, cloud storage, and cross-device real-time collaboration.

## Suggested next steps

1. Replace localStorage with a real backend such as Supabase (Postgres, Storage, Auth, and Realtime).
2. Add secure invite membership, space permissions, and account recovery.
3. Store larger uploads in object storage and add server-side virus/type checks.
4. Implement real agent plugout through provider APIs and an auditable orchestration layer—keeping API keys server-side only.
5. Add conflict handling, presence, cursors, notifications, search, and export/import.

No secrets, API keys, external CDNs, or backend services are included.
