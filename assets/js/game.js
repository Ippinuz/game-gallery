const container = document.getElementById("game");
const id = new URLSearchParams(location.search).get("id");

// Cards without a value in the JSON are skipped.
function cards(game) {
  return [
    ["Status", game.status],
    ["Platform", game.platform],
    ["Played on", game.playedOn],
    ["Year", game.year],
    ["My score", game.score != null ? `${game.score}<small>/10</small>` : null],
    ["Completion", game.completion != null ? `${game.completion}` : null],
  ]
    .filter(([, value]) => value != null && value !== "")
    .map(([label, value]) => `<div class="game-card"><span>${label}</span><h4>${value}</h4></div>`)
    .join("");
}

loadGames()
  .then((games) => {
    const game = games.find((g) => g.id === id);

    if (!game) {
      container.textContent = "Game not found.";
      return;
    }

    document.title = game.name;

    // If the hero image is missing, the grid image is used instead.
    container.innerHTML = `
      <article class="game-page">
        <div class="game-hero">
          <img src="${game.hero}" alt="" onerror="this.onerror=null;this.src='${game.grid}'">
          <div class="game-title">
            <h2>${game.name}</h2>
            <span data-status="${game.status}">${game.status}</span>
            ${game.release ? `<span class="game-release">${game.release}</span>` : ""}
          </div>
        </div>
        <img class="game-page-grid" src="${game.grid}" alt="${game.name}">
        <div class="game-cards">${cards(game)}</div>
      </article>`;
  })
  .catch((error) => {
    console.error(error);
    container.textContent = "Could not load the game.";
  });
