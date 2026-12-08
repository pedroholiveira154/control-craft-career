<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Portfolio
- All site content lives in src/data/portfolio.ts; components only render it (one place to edit).
- Animations use CSS plus small hooks in src/hooks (IntersectionObserver, scroll, canvas), no animation library (keep deps minimal); every effect must switch off under prefers-reduced-motion.
- Code comments and README are written in PT-BR (user requirement).
- Certificates live in src/data/certificacoes.ts as a list; the section auto-handles filters, paging and empty fields (adding one never touches components).
- Resume buttons render only when profile.links.resume is non-empty (no broken/disabled download links).

- Keep the fullscreen opening in Hero and the professional identity in Intro, using existing portfolio data, so the first screen stays uncluttered.
- Reveal groups observe their individual items with one observer and arm hidden states only after setup, so long lists and missing browser APIs cannot leave content inaccessible.
- Use shared reduced-motion and animated-dialog hooks for lifecycle handling, so effects respond to system preferences and dialogs preserve focus during exit.
- Hover-only card effects get a touch equivalent through the single `useTouchFocus` listener and the `data-touch-focus` / `data-active` attributes, so touch screens keep the highlights without per-card listeners.
- Decorative glows sit on full-width sections (content width goes on an inner wrapper) and fade to transparent at their edges, so no light is clipped at the container.
- Magnetic movement only engages while the cursor is over the element itself and stays below the gap between neighbours, so buttons never overlap.
