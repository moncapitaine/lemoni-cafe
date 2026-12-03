# Kafeneio Lemoni

**Live:** https://moncapitaine.github.io/lemoni-cafe/ · **WordPress before:** [open in Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/moncapitaine/lemoni-cafe/main/wordpress/blueprint.json)

Website of a fictional café in Paphos, used to show how a WordPress + Elementor site can be
taken over into a repository and maintained with AI from then on.

- **Before:** [`wordpress/`](wordpress/): the original site, rebuilt in the browser with WordPress Playground.
- **After:** this Astro site. Texts live in [`src/content/home.md`](src/content/home.md), colours in
  [`src/styles/theme.css`](src/styles/theme.css).
- **Demo script:** [`DEMO.md`](DEMO.md).

## How a change works here

1. Open an issue with the "Website change" form and say what you want in plain words.
2. Optional: ask for design variants and pick one.
3. Comment `@claude please implement this` on the issue. Claude opens a pull request.
4. Look at the pull request. Ask for changes in a comment, or approve it.
5. Merge. GitHub Actions publishes the site a minute later.
6. Something wrong? Press "Revert" on the pull request and merge that.

## Run it locally

```sh
npm install
npm run dev
```
