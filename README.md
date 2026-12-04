# game-gallery

Gallery of games I have beaten. Static site (HTML, CSS, JS), no build step.

## Data
One JSON file per platform in `assets/data/`. Required: `id`, `name`, `status`, `platform`, `grid`, `hero`.
Optional: `type`, `playedOn`, `year`, `developer`, `publisher`, `release`, `platforms` (array).

## Images (SteamGridDB style)
Each game has its own folder with two files:

- `grid.webp`: vertical cover (600x900), used in the gallery and on the game page
- `hero.webp`: wide banner (1920x620), used as the game page background

Example: `assets/img/pc/steam/bf4-steam/grid.webp` and `.../hero.webp`.
If `hero.webp` is missing, the grid image is used instead.
