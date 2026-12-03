# Demo: one change, two ways

**The change:** the café has different opening hours over Christmas and wants a notice at the
top of the home page.

**Christmas hours:** 24 Dec 07:00–13:00 · 25–26 Dec closed · 31 Dec 07:00–15:00 · 1 Jan closed.

## 0. Setup before the talk (5 min)

- Open the WordPress site: **[Playground link](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/moncapitaine/lemoni-cafe/main/wordpress/blueprint.json)**.
  Wait until the café page shows (about 30 seconds). Click through the Elementor wizard once
  (see step 1) and check that the editor opens, so it doesn't eat stage time.
- Open the live Astro site in a second tab: https://moncapitaine.github.io/lemoni-cafe/
- Open this repository in a third tab, and Claude Code in a terminal inside a clone.

## 1. The old way: WordPress + Elementor (about 4 min)

1. Click **Edit with Elementor** in the admin bar. The first time, Elementor shows its own
   setup wizard ("Get connected", then a Pro upsell): click **Skip for now**, then **Skip**,
   then open **Edit with Elementor** again. Worth a remark: the page builder wants an account
   and sells you Pro before you have changed a word.
2. Drag a new section above the hero, add a Text Editor widget, type the hours, pick a colour.
3. Click **Update**. It is live.

Points to make while doing it:

- Nobody reviewed it. A typo in the hours is live for every visitor right now.
- Look at the colour picker: Elementor offers any colour, so the brand palette erodes over the years.
- What changed? Revisions exist, but only per page and not "who changed what across the site".
- To undo next week you have to remember to delete the section by hand.
- Behind the scenes: open `wordpress/elementor-data.json`. This is what Elementor stores in the
  database: a tree of widgets with inline colours and pixel sizes. That is "the website".

## 2. The takeover (about 3 min, show the result, don't run it live)

How to ask Claude Code for a takeover like this one:

> Here is a WordPress site built with Elementor. Rebuild it as an Astro site: same content,
> same colours and fonts, one content file the owner can edit, a theme file with the brand
> colours, and a GitHub Pages deploy on every merge to main.

Show side by side: `wordpress/elementor-data.json` and `src/content/home.md`. Same content,
but now it reads like a document. Then `src/styles/theme.css`: six brand colours, named.

## 3. The new way: issue → design → pull request → merge (about 10 min)

1. **Idea → issue.** New issue, "Website change" form. Type in plain words:
   *"Over Christmas we have different opening hours, guests should see them right away."*
   Ask Claude (in Claude Code or claude.ai) to turn it into a proper issue: goal, where on the page,
   the exact hours, how to check it's done, and that it should disappear after 2 January.
2. **Design → choice.** Ask Claude Design for 2–3 variants of the notice (thin bar above the
   header, card inside the hero, a line in the opening-hours section), using the colours in
   `theme.css`. Pick one, paste its link into the issue.
3. **Implement.** Comment on the issue: `@claude please implement the chosen variant`.
   (Or in Claude Code: "implement issue #3". Fallback: stand-by pull request #2, variant B with the animated tree; draft #1 is a second spare.) Claude opens a branch and a pull request.
4. **Review.** In the pull request: the plain-words summary, the screenshot, and the diff.
   Point out that the hours live in `home.md` and the colour comes from `theme.css`, so the
   brand can't drift. Optional: comment `@codex review` for a second opinion from another AI.
5. **Release.** Merge. Show the Actions tab: build, deploy, done in about a minute. Reload the live site.
6. **Undo.** On the merged pull request, click **Revert**, merge that pull request. The notice is
   gone, and the history shows both steps with names and dates.

## WordPress vs. repository, side by side

| | WordPress + Elementor | Repository |
|---|---|---|
| Where the site lives | Database + plugins on a server | Files in git |
| Making a change | Edit live in the builder | Issue, design, pull request |
| Review | None | Owner looks at the pull request, AI checks the code |
| Brand consistency | Any colour, any font, per widget | Named colours in one theme file |
| History | Page revisions | Every change, who, when, why |
| Undo | Restore a backup, or by hand | Revert one pull request |
| Updates | Core, theme, plugins, security patches | No server, no plugins to patch |
| Hosting | PHP host, database | Static files, GitHub Pages for free |

## Using Codex instead of Claude

Same loop. Codex reads `AGENTS.md` (here it points to `CLAUDE.md`), and in GitHub you write
`@codex` instead of `@claude`. For the design step, use Figma, since Claude Design is Claude-only.
