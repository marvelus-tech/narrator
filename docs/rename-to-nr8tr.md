# Rename repository for GitHub Pages

Pages serves `https://<org>.github.io/<repo-name>/`. The app builds with `NEXT_PUBLIC_BASE_PATH=/nr8tr`, so the repository name must be **`nr8tr`** for assets and canonical URLs to match.

## Steps (owner)

1. Open **https://github.com/marvelus-tech/narrator/settings**
2. Under **General** → **Repository name**, change `narrator` to `nr8tr`
3. Confirm the redirect. GitHub will forward old links to `marvelus-tech/nr8tr`.
4. Wait for the **Deploy GitHub Pages** workflow on `main` to finish (Actions tab).
5. Verify:
   - `https://marvelus-tech.github.io/nr8tr/` returns **200**
   - `https://marvelus-tech.github.io/nr8tr/showcase/shot-01.webp` returns **200**
   - Landing monitor shows stills and loops (not broken images)

## After rename

- Update local remotes: `git remote set-url origin https://github.com/marvelus-tech/nr8tr.git`
- Re-authorize the Cursor GitHub App for `marvelus-tech/nr8tr` if cloud agents lose access.

Until rename completes, the site may load at `/narrator/` with assets pointing at `/nr8tr/` (broken showcase). Track as **NR-18**.