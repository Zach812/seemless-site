# seemless-site

The Seemless website, served by GitHub Pages. Plain HTML, CSS and one small script: no build step.

- The download button links to `https://github.com/Zach812/seemless-releases/releases/latest/download/Seemless-Setup.exe`,
  so it always serves the newest release. This site never hosts the installer.
- `site.js` reads the latest release from the GitHub API to show the version, size and SHA-256.
  If that fails the page still works.
- The Content-Security-Policy in `index.html` allows only this site's own files and `api.github.com`.

Preview locally: open `index.html` in a browser.
