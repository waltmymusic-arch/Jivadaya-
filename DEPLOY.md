# Deploying the Jivadaya website

**Live (test):** https://test.jivadaya.org

Deploys are **git push-to-deploy**. Pushing to the `main` branch of the
`production` remote makes the server build the app and switch to the new
version. Nothing else is needed: no SSH shell, no FTP, no manual restart.

```
your PC ──git push──▶ VPS bare repo ──hook──▶ npm ci + next build ──▶ restart ──▶ test.jivadaya.org
```

## Deploy (every time)

```powershell
git add -A
git commit -m "Describe your change"
npm run deploy          # same as: git push production HEAD:main
```

The push output streams the server's build log (lines start with `[deploy]`).
Wait until you see:

```
[deploy] Live: https://test.jivadaya.org (<commit>)
```

- **Build failed?** You'll see `[deploy] BUILD FAILED - the live site was NOT changed.`
  The old version keeps running. Fix the error locally (`npm run build`), commit, push again.
- **Always run `npm run build` locally first.** It catches most errors before they reach the server.
- Only the `main` branch is deployed. Pushing any other branch just stores it.

## One-time setup on a developer machine

1. **SSH key.** You need an SSH key whose public half has been added to the
   server as a *git-only* key (ask the server admin). On this PC (devpc-new),
   user `parth` already has one: `C:\Users\parth\.ssh\id_ed25519_jivadaya`.

2. **SSH config.** Add this to `C:\Users\<you>\.ssh\config`:

   ```
   Host jivadaya-deploy
       HostName jivadaya.org
       User odoo
       IdentityFile ~/.ssh/id_ed25519_jivadaya
       IdentitiesOnly yes
   ```

3. **Git remote** (run inside the project folder):

   ```powershell
   git remote add production jivadaya-deploy:repos/jivadaya-web.git
   git fetch production
   git branch -u production/main main
   ```

   If the folder has no `.git` yet, clone instead:
   `git clone jivadaya-deploy:repos/jivadaya-web.git jivadaya`

4. **Test it:** `git ls-remote production` should print the `main` commit without errors.

> The key is restricted to git commands only. `ssh jivadaya-deploy` will **not**
> give you a shell, and that's intentional.

## Environment variables / secrets

Secrets are **never committed** (`.env*` is git-ignored). On the server they live in
`/home/odoo/jivadaya-web/shared/.env.production.local`, which is linked into every release.

| Variable         | Needed? | Purpose |
|------------------|---------|---------|
| `GEMINI_API_KEY` | Optional | Enables live Gemini answers in the "Vedic AI" chat (`/api/wisdom`). Without it, the built-in answer database is used. |

Changing a secret needs server admin (root) access. After editing the file, restart with
`sudo systemctl restart jivadaya-web`.

## How it works on the server (for admins)

| Item | Location |
|------|----------|
| Bare git repo | `/home/odoo/repos/jivadaya-web.git` |
| Deploy hook | `/home/odoo/repos/jivadaya-web.git/hooks/post-receive` |
| Releases (last 3 kept) | `/home/odoo/jivadaya-web/releases/<date>-<commit>/` |
| Live release | `/home/odoo/jivadaya-web/current` → symlink to a release |
| Secrets | `/home/odoo/jivadaya-web/shared/.env.production.local` |
| App service | `jivadaya-web.service` (Node 22, `next start` on `127.0.0.1:3002`) |
| Restart trigger | `jivadaya-web-restart.path` restarts the service when the hook touches `/home/odoo/jivadaya-web/.restart` |
| Nginx | `/etc/nginx/sites-enabled/test-odoo` (`test.jivadaya.org` → `127.0.0.1:3002`, Let's Encrypt cert `jivadaya.org`) |

Useful commands (root):

```bash
systemctl status jivadaya-web
journalctl -u jivadaya-web -n 100 -f
```

**Roll back** to the previous release (root):

```bash
cd /home/odoo/jivadaya-web
ls -1t releases/
sudo -u odoo ln -sfn /home/odoo/jivadaya-web/releases/<previous-release> current
sudo systemctl restart jivadaya-web
```

Or just `git revert` the bad commit and deploy again.

**Grant a new developer access:** append their public key to `/home/odoo/.ssh/authorized_keys`
with the git-only prefix (the file is read-only, so `chmod u+w` it first and `chmod 400` it after):

```
restrict,command="git-shell -c \"$SSH_ORIGINAL_COMMAND\"" ssh-ed25519 AAAA... name-of-developer
```
