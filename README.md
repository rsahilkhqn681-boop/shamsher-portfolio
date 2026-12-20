# Shamsher - personal portfolio

A one-page personal portfolio site for Shamsher, who works in loan recovery.
Plain HTML, CSS and a small vanilla JavaScript animation. No framework, no build
step, no dependencies.

## What's here

```
index.html               the page
css/style.css            all styling
js/build-animation.js    the cursor "build" animation (vanilla JS)
assets/portrait.jpg      the portrait used in the hero
LICENSE                  MIT
```

## Open it

Either open `index.html` directly in a browser, or serve the folder:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Notes

- The page is static: no analytics, no trackers, no third-party requests.
- The build animation is skipped when the visitor's system asks for reduced
  motion, and there is a "Replay build" button to run it again.
- The content is deliberately limited to what is on the page: who he is, what he
  does, how he works, and an email address. Nothing about clients or numbers is
  claimed.

## License

MIT, see [LICENSE](LICENSE).
