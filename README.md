# Jewel: The Last Timeline website

This website explains the proposed game to management. Ten students play five two-person missions, guided by NY, a character run by the game. Each mission has three rounds. Each player earns five jigsaw pieces: one in round 1, two in round 2 and two in round 3. A mission targets about 10 minutes, and 15 minutes at most; both timings need playtesting. The missions, game setup and ending are concepts under development.

The static website is served from the repository root. Role identities are in `roles.js`. The paired missions are in `groups.js`: each has `mission`, `hook`, `challenge`, `story`, `goal`, `jobs`, `play`, `mistakes`, `lesson` and three `levels`. After editing the data or template, run `node build.mjs` to regenerate `index.html`, five mission pages and ten compatible role pages. Concept artwork details are in `ARTWORK.md`.

Each team’s illustrated top-down roadmap has three numbered links to its three round descriptions. The route and markers are website navigation, not saved game progress; illustrations and locations are fictional concepts.

The home-page jigsaw is a numbered 10-column by 5-row concept layout. Each role keeps its own column and five piece numbers. Row 1 is round 1, rows 2 and 3 are round 2, and rows 4 and 5 are round 3. Select a piece to see its role, mission and round. The drawing is a concept; physical jigsaw prototypes in the sibling `jigsaw-3d` folder require printer-specific slicing and physical fit testing.

The original two-option website is maintained in a separate repository.
