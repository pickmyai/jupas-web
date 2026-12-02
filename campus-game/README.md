# Campus Life

The web game opens at `/campus-life/`. The game index at `/games/` links to the three languages. The same bundle runs inside the JUPAS app.

Each turn presents one life decision with three options. Each option explains a tradeoff before selection. The receipt records the actual immediate outcome, and later opportunities identify the earlier choice that unlocked them.

Each term file has 24 rows in stable story order. Opening-term rows start with the story title. Every row then gives the opening, two playable approaches, the complication, the trial and the ending. Each cell contains Traditional Chinese and English separated by `~`. Simplified Chinese uses the bundled character mapping. `decisions.txt` maps the first choices to subject, income, health and relationship effects. Later choices and term reflections use the state in `engine.mjs`. Existing story and scene identifiers must keep their meanings across editions.

Run the checks and rebuild both copies from the website repository.

```sh
node --test campus-game/engine.test.mjs
node scripts/build-campus.mjs --app ../app/assets/campus_life
npm run build
```

Increment the edition in the build script for a new public release. The builder refuses to replace a changed published pack at an existing version. Use `--draft` only while that edition is still unpublished. Commit the new manifest and pack alongside the previous immutable editions. After deployment, the browser verifies a full pack before switching the current edition. The app verifies downloads into its support directory and keeps its bundled copy for offline play. A save pins the edition it started on. Course sharing and note creation require an explicit choice in the app.
