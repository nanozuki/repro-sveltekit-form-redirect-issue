# Remote form redirect to another origin shows the error page in WebKit

A remote `form` that calls `redirect(303, <other origin>, { external: true })` refreshes every query on the page
before the browser leaves. WebKit cancels those requests as soon as the navigation away starts, the query rejects with
`TypeError: Load failed`, and the page renders the root error page (`500 Internal Error`) until the external page
arrives.

- `src/routes/data.remote.js`: `getTime`, a query that takes 1 s, and `leave`, a form that redirects to
  `http://127.0.0.1:4174/`.
- `external-server.js`: the other origin, which takes 3 s to respond, like an OAuth provider's page.
- `/`: renders `getTime` and the enhanced form (`<form {...leave}>`).
- `/native`: the same, but with `<form method={leave.method} action={leave.action}>`, so the browser submits it
  natively.

## Run

```sh
pnpm install
pnpm exec playwright install webkit chromium
pnpm exec playwright test --repeat-each 5
```

The test clicks the button, waits 1.5 s (the external page is still loading), and reads the page.

| Page | WebKit | Chromium |
| --- | --- | --- |
| `/` (enhanced) | `500 Internal Error`, 5/5; `getTime` cancelled; console `TypeError: Load failed` | old page, then the external page; `getTime` still requested |
| `/native` | old page, then the external page; no remote requests | same |

Manually: `pnpm build && pnpm preview`, `node external-server.js`, open http://localhost:4173 in Safari and click
the button.
