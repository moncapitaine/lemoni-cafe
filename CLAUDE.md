# Kafeneio Lemoni website

Astro site for a (fictional) café. It was taken over from a WordPress + Elementor
site; `wordpress/` holds the original setup for comparison. The site owner is not a
developer: explain changes in plain words, without git jargon.

## Where things are

- `src/content/home.md`: every text on the page (frontmatter). Most changes happen here.
- `src/styles/theme.css`: brand colours and fonts. Use these variables, never new hex values.
- `src/pages/index.astro`: page layout and section styles.
- `.github/workflows/deploy.yml`: a merge to `main` builds and publishes to GitHub Pages.

## Rules

- Work on a branch and open a pull request; never push to `main`.
- Keep the look consistent with the existing sections (Playfair Display headings, Inter body,
  the colour variables in `theme.css`).
- Run `npm run build` before you open a pull request.
- In the pull request, describe the change for the owner: what visitors will see, where,
  and a screenshot when the look changes.
- Mobile matters: check the page at 375px width.
