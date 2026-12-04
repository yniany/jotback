# Jotback Agent Guidelines

## 1. Project Positioning
- Lightweight, strictly local, offline Obsidian plugin with zero runtime dependencies.
- Never introduce network requests, telemetry, or third-party tracking.

## 2. Core Data Contracts (Do Not Break)
- Each memo is a standalone Markdown file named `YYYY-MM-DD-HHMMSS-mmm.md`.
- Frontmatter only creates and manages `created`, `pinned`, and `tags`. Never read, write, or modify Obsidian's native `aliases` or `cssclasses`.
- YAML `tags` is the sole source of truth for card tags and filtering; `#tag` in the memo body remains untouched and is never auto-synced to frontmatter.
- Creation time resolution priority: `frontmatter.created` -> filename timestamp -> Vault file `ctime`.

## 3. Key Implementation Constraints
- Every dynamic `MarkdownRenderer.render` call site (view lists, modals, etc.) must attach an independent child `Component` and unload it via `removeChild` before re-rendering or closing; never bind long-lived renders directly to the host view or plugin.
- Maintain compatibility across Desktop / Mobile and English / Chinese locales.

## 4. Delivery Gate
- Every change must sequentially pass `npm test`, `npm run lint` (`--max-warnings=0`), and `npm run build`.
