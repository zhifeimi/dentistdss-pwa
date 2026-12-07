# Contributing to DentistDSS PWA

Thank you for your interest. Before you start larger work, open an issue to
discuss it.

This project has no open-source license; see the README.

## Development

- Prerequisites: Deno 2.9.2+ (no npm, no repository `node_modules/`).
- Before you open a pull request, run `deno task check && deno task test && deno task build`. It must pass.
- Work on a branch and open a pull request against `main`.
- `main` is protected:
  - these checks must pass: Test and build, Validate Vercel contract, Analyze JavaScript and TypeScript and the Vercel preview;
  - the branch must be up to date with `main`;
  - review conversations must be resolved.
- Pull requests are squash-merged.
- Use Conventional Commits for titles: `feat:`, `fix:`, `docs:`, `chore:`,
  `ci:` and so on.
- Add or update tests for every change in behaviour.

## Never commit

This repository is public. CI rejects several of these:

- secrets, keys, keystores, `.env` and kubeconfig files;
- private network addresses, host names or local paths;
- coding-agent plans, specs and local agent state;
- personal data: real patient or user data, personal email addresses and
  per-file author tags (Git already records authorship).

Test data must be invented. Use `example.com` addresses and RFC 5737 IPs.

Configure Git to use your GitHub-provided `noreply` email address, so your
personal address does not appear in commits.
