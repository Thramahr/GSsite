Thrakmahr's Realm — Static site

This repository contains a small static site (HTML, CSS, a bit of React) intended to be published to GitHub Pages.

How to publish to GitHub Pages (manual steps)

1. Create a repository on GitHub (e.g., `thrakmahr-homepage`).
2. From your project root run the following in PowerShell (replace <your-remote-url> with the GitHub repo URL):

```powershell
git init
git add .
git commit -m "Initial commit"
# add the GitHub remote
git remote add origin <your-remote-url>
# push to main (create branch if needed)
git branch -M main
git push -u origin main
```

3. Enable GitHub Pages in repository settings:
   - Settings → Pages → Source: choose `main` branch and `/ (root)` folder, then Save.
   - Wait a minute and the site will be published at `https://<your-username>.github.io/<repo-name>/`.

Automated publish via GitHub Actions (optional)

I included a sample GitHub Actions workflow to build and deploy to the `gh-pages` branch using the `peaceiris/actions-gh-pages` action. Create a repo, push your code, then enable the Actions workflow or add a GitHub token if needed.

If you want, I can:
- Create the GitHub repo for you (I can't do that without your credentials).
- Run the git commands locally and help you push, or provide the exact commands to paste into PowerShell.
- Convert the inline Babel JSX to a small production build if you prefer a compiled bundle (recommended).
