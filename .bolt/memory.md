# Project memory

## Product intent & audience

- Project is a website for **Hansuli Homestay** (`hansulihomestay.com`), intended for production deployment on **GitHub Pages** with a custom domain.
- Deployment stack: Vite + React, deployed via a GitHub Actions workflow ("Deploy to GitHub Pages") that publishes the built site on pushes to `main`.
- Repo includes a custom-domain file (CNAME-style) for GitHub Pages.

## Brand personality & voice

- Hospitality/homestay business — warm, welcoming presentation is implied by the domain/purpose.

## Visual design & UX direction

- Built with Tailwind CSS classes, React hooks, and `lucide-react` icons per `.bolt/prompt` conventions (see authoritative instructions there).
- No project-specific visual decisions recorded yet beyond framework defaults.

## Decisions, constraints & rationale

- **Custom domain setup (resolved direction):**
  - Root domain `hansulihomestay.com` uses GitHub Pages A records (`185.199.108–111.153`); CNAME at root is invalid — only subdomains like `www` may use CNAME.
  - `www` subdomain should CNAME to `<username>.github.io`.
  - GitHub-side requirements: Pages source must be **GitHub Actions** (not "Deploy from a branch"); the custom domain must also be entered in **Settings → Pages**, not just the domain file in the repo.
  - DNS propagation can take minutes to hours; 404 from GitHub Pages means DNS reaches GitHub but the site isn't published/served for the domain yet.
- Deployment troubleshooting flow established: check Actions run status → Pages source setting → custom domain registered in Settings → DNS records → propagation wait.

## Open questions & assumptions

- Assumed the workflow file and domain file in the repo are correct (verified at the time); the active blocker was GitHub-side configuration/DNS.
- GitHub username used for the `www` CNAME target not yet recorded.
- Whether `www.hansulihomestay.com` should redirect to the root (or vice versa) via GitHub Pages "enforce HTTPS" / redirect settings is unresolved.
- Whether the user has completed the Settings → Pages steps and whether the latest Actions run succeeded is not yet confirmed.