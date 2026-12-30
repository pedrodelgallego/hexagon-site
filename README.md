# HEXAGON website

The static website for [HEXAGON](https://github.com/pedrodelgallego/hexagon-music). Pages are in `site/` and are published to GitHub Pages by `.github/workflows/pages.yml` (repository Settings > Pages > Source: "GitHub Actions").

## Generated pages

`learn.html`, `mcp.html` and `modules.html` are generated; edit the script, not the page. The scripts read the app's source, so check out the app next to this repository, or set `HEXAGON_APP` to its path.

```sh
node scripts/build-learn-page.mjs
node scripts/build-mcp-page.mjs
node scripts/build-modules-page.mjs   # also needs a C++17 compiler
```

Node 22.18 or newer. Commit the generated pages: publishing only uploads `site/`.

## Licence

MIT, see `LICENSE`.
