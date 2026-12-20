# Project memory

## Product intent & audience

- Production website for **Hansuli Homestay** (`hansulihomestay.com`), a hospitality/homestay business, deployed to **GitHub Pages** with a custom domain via a GitHub Actions workflow ("Deploy to GitHub Pages") on pushes to `main`.
- SEO matters to the user: they actively care about how the site appears in Google search previews (logo shown in results, favicons).

## Brand personality & voice

- Warm, welcoming hospitality presentation implied by the business type.
- Uses the new brand logo (`public/updated-logo.jpeg`) as the current visual identity.

## Visual design & UX direction

- Framework stack per `.bolt/prompt` conventions (Tailwind classes, React hooks, `lucide-react` icons — see authoritative instructions there).
- **Logo/favicon standard (established):** all favicon and SEO metadata references must point to `public/updated-logo.jpeg`. The old logo (`public/logo.jpeg`) was deleted from the repo entirely and must not be reintroduced in any new pages, metadata, or assets.

## Decisions, constraints & rationale

- **Old logo removal (done):** Replaced `public/logo.jpeg` references everywhere (favicon link + two SEO metadata blocks) with `public/updated-logo.jpeg`, then deleted the old file. Build verified passing. Rationale: Google search preview was showing the outdated logo.
- **SEO refresh caveat:** Google re-crawls on its own schedule; after deploying, the preview updates only after recrawl. Recommended using Google Search Console "Request indexing" on the homepage to speed it up (user action pending).
- **Custom domain setup (resolved direction):** Root domain uses GitHub Pages A records (`185.199.108–111.153`); CNAME only valid on subdomains (`www` → `<username>.github.io`). Pages source must be **GitHub Actions** (not "Deploy from a branch"), and the custom domain must also be entered in Settings → Pages, not just the domain file. DNS propagation can take minutes to hours; a 404 means DNS reaches GitHub but the domain isn't serving yet.
- Deployment troubleshooting flow: Actions run status → Pages source setting → custom domain in Settings → DNS records → propagation wait.

## Open questions & assumptions

- Has the logo update been deployed, and has the user requested reindexing in Google Search Console? Old preview/favicons may persist until then (browser tab cache also possible).
- GitHub username for the `www` CNAME target not yet recorded.
- Whether `www` should redirect to root (or vice versa) via Pages redirect/HTTPS settings is unresolved.
- Confirmation still pending that Settings → Pages steps were completed and the latest Actions run succeeded.