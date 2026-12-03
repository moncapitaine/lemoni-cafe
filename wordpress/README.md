# The "before": WordPress + Elementor

`blueprint.json` rebuilds the original WordPress site in the browser with
[WordPress Playground](https://playground.wordpress.net): WordPress, the Hello Elementor theme,
the Elementor plugin and the café home page. Nothing is installed, nothing is hosted, and
closing the tab throws it away.

**[Open the WordPress site in Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/moncapitaine/lemoni-cafe/main/wordpress/blueprint.json)** (works because this repository is public).

`elementor-data.json` is the page as Elementor stores it: a tree of sections, columns and
widgets with inline colours and font sizes, saved in the database. Compare it with
`src/content/home.md`, which holds the same content after the takeover.
