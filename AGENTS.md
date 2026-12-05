<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the homepage service network as a technical nine-node web with planem in the anthracite center, branching routes, moving data points, and linked outer service nodes; this preserves its established visual identity.
- Keep the About page customer star directly after the profile section, with the customer at its center, planem as coordinator, linked contact/service nodes, and no moving points on its lines; this distinguishes personal guidance from the homepage network.
- Router uses trailingSlash: "preserve"; the prerenderer requests paths with a trailing slash, and the default redirect caused a loop that skipped all subpages from static output.
- Calculators keep their rules as pure functions in `src/lib/*.ts` with a test beside them; components only render, so the logic runs during prerender and stays verifiable.
- A service page with subpages is an Outlet-only file (`leistungen.<service>.tsx`) plus `leistungen.<service>.index.tsx` for the overview and one file per subpage, each listed in `pages` in vite.config.ts; otherwise the overview becomes a layout and subpages get no static folder.
- Service subpages use `ServiceSubpage` and `subpageHead` (src/lib/service-subpages.ts); FAQ entries live once in a `src/lib` list with a page assignment, so the visible list and FAQPage JSON-LD cannot drift apart.
