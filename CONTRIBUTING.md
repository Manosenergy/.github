# Contributing

These defaults apply to every repository in the MANOS Energy organisation unless the repository has its own `CONTRIBUTING.md`.

## Before you start

- Read the [Code of Conduct](CODE_OF_CONDUCT.md).
- Security problems go to the private channel in [SECURITY.md](SECURITY.md), never to a public issue.
- For anything larger than a small fix, open an issue first so the approach can be agreed before work starts.

## Branches

| Rule | Detail |
| --- | --- |
| `main` is protected | No direct pushes. Every change lands through a pull request. |
| One topic per branch | Name it `<type>/<short-description>`, for example `feat/battery-soc-chart` or `fix/meter-timezone`. |
| Short-lived | Keep branches small and rebase on `main` before asking for review. |
| No force-push to shared branches | Force-pushing is fine on your own feature branch only. |

## Commit messages

We use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):

```
<type>(<optional scope>): <description>

<optional body: why, not what>

<optional footer: Refs #123, BREAKING CHANGE: ...>
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

- Use the imperative mood: "add", not "added".
- Keep the subject line under 72 characters, with no full stop at the end.
- Mark breaking changes with `!` after the type (`feat!: ...`) or a `BREAKING CHANGE:` footer.

## Pull requests

- Fill in the pull request template.
- **At least one approving review is required** before merge, and the author cannot approve their own pull request.
- All required checks must pass.
- Resolve every review conversation before merging.
- Squash-merge by default, so `main` reads as one conventional commit per change.

## Green engineering checklist

- [ ] No third-party trackers, analytics, pixels or remotely loaded fonts.
- [ ] Page weight and request count stay inside the page budget.
- [ ] Motion respects `prefers-reduced-motion`.
- [ ] Static or pre-rendered where possible.
- [ ] Any number in docs or marketing copy has been measured, or carries a cited source.

## Secrets and data

Never commit credentials, API keys, `.env` files, customer data or device serial numbers. If you commit one by mistake, tell the maintainers immediately: rotating the secret matters more than rewriting history.
