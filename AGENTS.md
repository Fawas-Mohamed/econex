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

## EverBreeze Comfort architecture
- Keep the TanStack Start file router and root shared layout; all page navigation uses typed router links for reliable SSR.
- Store the fixed, approved service and illustrative project content in src/data/content.ts; keep invented company facts out of the content.
- Shared page elements live in src/components/site.tsx, with theme colors in src/styles.css so both themes use the same layout.
- Booking, quote and contact flows are frontend-only demonstrations; keep personal information in component state and do not add submission endpoints without a new request.
- Form validation lives in src/lib/form-validation.ts with tests under src/test; attachment previews use revocable object URLs, never uploads.
- Load the building cutaway lazily behind ClientOnly and an error boundary; use on-demand frames and constrained OrbitControls to avoid unnecessary rendering.
- Import media through committed .asset.json pointers and preserve the uploaded logo proportions; first-view photography loads at high priority.
