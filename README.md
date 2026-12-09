# game-gallery

Gallery of games I have beaten. Static site (HTML, CSS, JS), no build step.

## Data
One JSON file per platform in `assets/data/`. Required: `id`, `name`, `status`, `platform`, `grid`.
Optional: `playedOn`, `year`, `score`, `completion`, `genre`, `developer`, `publisher`, `platforms` (array, e.g. `["steam", "xbox", "playstation"]`).
Optional fields without a value are hidden on the game page.

## Images
`grid`: vertical cover (2:3), used in the gallery and on the game page.
Example: `assets/img/grids/pc/bf4-grid.webp`.

## How the pages are built
HTML lives in `<template>` tags (`index.html` and `game.html`). The JS clones a template and fills every `data-field="..."` with the value of the same name in the JSON.
To add a field: add an element with `data-field="name"` to the template (inside a `data-card` block if it is a card).
