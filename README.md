# BJAR BUSINESS website

A static, mobile-first company website built with HTML, CSS, and vanilla JavaScript. It is designed to deploy to GitHub Pages without a paid server or application backend.

## Configure public links

Edit `config.js` before publishing:

```js
window.BJAR_SITE_CONFIG = {
  downloads: {
    androidCustomer: "",
    windowsCustomer: ""
  },
  contact: {
    url: ""
  }
};
```

Replace a blank customer download value with the verified public HTTPS download URL for that customer app. Replace `contact.url` with a verified public contact URL, `mailto:` address, or `tel:` number. Blank or unsafe download URLs remain disabled and display “Coming Soon”; an unconfigured contact link stays unavailable. Do not put credentials, signing keys, private projects, or other secrets in this public repository.

English and Arabic are available. Zakho Badini Latin is not yet translated; all 113 required translation keys are awaiting review by a native speaker from Zakho. The selector disables Badini until every key is populated, and the page explains why rather than showing English or another dialect as Badini. Do not enable the option until the translations have been reviewed.

The privacy page is an initial notice, not legal advice or a finalized policy. Complete the items flagged for confirmation on `privacy.html` before treating it as final. The future domain `bjarbusiness.com` is not configured or represented as registered.

## Preview locally

Open `index.html` in a browser, or serve this folder with any static file server. No build step or package installation is required. Paths are relative, so the site also works under a GitHub project path such as `/REPOSITORY/`.

## Publish with GitHub Pages

1. Create an empty **public** GitHub repository for the website to use GitHub Pages on the free plan. Review `git status` and stage only the website files—never private application projects or secrets. From this folder, initialize and push the site (replace the placeholders):
   ```sh
   git init -b main
   git add index.html style.css script.js config.js privacy.html 404.html README.md robots.txt assets .github
   git commit -m "Build BJAR BUSINESS website"
   git remote add origin https://github.com/OWNER/REPOSITORY.git
   git push -u origin main
   ```
2. In the repository, open **Settings → Pages** and set the build/deployment source to **GitHub Actions**.
3. Ensure the workflow at `.github/workflows/pages.yml` is present on `main`. A push to `main` will run the workflow and deploy the static site.
4. Open **Actions** and wait for the **Deploy BJAR BUSINESS website** workflow to complete successfully. The workflow stages only the named public website files and assets (plus a `CNAME` if configured), rather than uploading the full repository.
5. In **Settings → Pages**, copy the public URL GitHub Pages displays. For a project repository, the URL format is `https://OWNER.github.io/REPOSITORY/`. If the repository is named `OWNER.github.io`, it is `https://OWNER.github.io/`.
6. Replace `OWNER` and `REPOSITORY` with the actual GitHub account and repository names; these are not known in this project folder.

No deployment has been run from this local project, so no live URL is claimed here.

## Connect `bjarbusiness.com` later

Only do this after registering/controlling the domain and deciding whether the apex (`bjarbusiness.com`) or `www` host should be canonical:

1. In the repository’s **Settings → Pages → Custom domain**, enter the chosen host and save. GitHub Pages will create/update the repository’s `CNAME` file.
2. At the domain DNS provider, configure the records GitHub Pages currently recommends for the selected host. For an apex domain, GitHub Pages commonly uses A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`; for `www`, use a CNAME to `OWNER.github.io`. Check GitHub’s current custom-domain documentation before applying DNS changes.
3. Wait for DNS to propagate, then return to **Settings → Pages** and enable **Enforce HTTPS** once GitHub reports the certificate is ready.
4. Update this site’s social-sharing metadata and add a sitemap/canonical URL only after the chosen public domain is live.

Do not add a CNAME or domain-specific canonical URLs before the domain is configured. GitHub Pages can serve the site at its repository URL in the meantime. The current Open Graph title/description are domain-independent; add an absolute social preview image URL and sitemap after the final public URL is known.

## Website files

- `index.html` — homepage and business information sections
- `privacy.html` — initial privacy notice with confirmation reminders
- `404.html` — GitHub Pages not-found page
- `style.css`, `script.js`, `config.js` — design, interactions, and public settings
- `assets/` — local brand mark and favicon
- `.github/workflows/pages.yml` — static GitHub Pages deployment workflow
