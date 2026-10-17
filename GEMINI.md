# JIVADAYA website: agent instructions

Next.js 16 (App Router) + React 19 + Tailwind 4. The whole UI is a client app in
`src/App.tsx` + `src/components/`, loaded by `src/app/page.tsx`. The only server code is
`src/app/api/wisdom/route.ts` (Gemini, with an offline fallback). Read `AGENTS.md` too:
this Next.js version has breaking changes.

- Dev server: `npm run dev` (http://localhost:3000)
- Type check: `npm run lint`
- Production build: `npm run build`

## Deploying

Full guide: [DEPLOY.md](DEPLOY.md). The short version:

**Deploy = commit + `npm run deploy`** (`git push production HEAD:main`). The VPS builds the
app and serves it at https://test.jivadaya.org.

When the user asks you to deploy / publish / push live / update the test site:

1. Run `npm run build` locally. If it fails, fix it and don't deploy.
2. `git status`. Commit the intended changes with a clear message. Never commit `.env*`
   files, `node_modules/`, `.next/` or `dist/` (they are git-ignored; keep it that way).
3. Run `npm run deploy` and read the `[deploy]` lines in the output.
4. Success = `[deploy] Live: https://test.jivadaya.org (...)`. Open the URL to confirm.
   `[deploy] BUILD FAILED` = the live site is unchanged. Fix and redeploy.
5. If the `production` remote is missing or SSH fails, follow "One-time setup" in DEPLOY.md.
   Don't invent other deploy methods (FTP, scp, manual server edits).

Rules:
- Only `main` is deployed. Deploy only when the user asks.
- The deploy key is git-only. Don't try to open a shell on the server with it.
- Secrets (e.g. `GEMINI_API_KEY`) live on the server, not in the repo. Changing them needs
  the server admin.
- Keep large media in `public/` reasonable in size. Every new file is uploaded on push.
