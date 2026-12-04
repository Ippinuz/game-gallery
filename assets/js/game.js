const container = document.getElementById("game");
const id = new URLSearchParams(location.search).get("id");

// Optional fields: only shown when the game has them in the JSON.
function details(game) {
  const items = [
    ["Developer", game.developer],
    ["Publisher", game.publisher],
    ["Release", game.release],
    ["Platforms", game.platforms?.join(", ")],
  ].filter(([, value]) => value);

  if (items.length === 0) return "";

  return `<div class="game-page-dev">${items
    .map(([label, value]) => `<div><h6>${label}</h6><span>${value}</span></div>`)
    .join("")}</div>`;
}

loadGames()
  .then((games) => {
    const game = games.find((g) => g.id === id);

    if (!game) {
      container.textContent = "Game not found.";
      return;
    }

    document.title = game.name;

    // Hero is the banner; if hero.webp does not exist yet, the grid image shows instead.
    container.innerHTML = `
      <div class="game-hero" style="background-image: url('${game.hero}'), url('${game.grid}')"></div>
      <article class="game-page">
        <img class="game-page-grid" src="${game.grid}" alt="${game.name}">
        <div class="game-page-info">
          <div class="game-page-title">
            <h1>${game.name}</h1>
          </div>
          <div class="badges">
            <span data-chip="${game.status}">${game.status}</span>
            <span class="badge">${game.platform}</span>
            ${game.playedOn ? `<span class="badge">${game.playedOn}</span>` : ""}
            ${game.year ? `<span class="badge">${game.year}</span>` : ""}
          </div>
          ${details(game)}
        </div>
      </article>`;
  })
  .catch((error) => {
    console.error(error);
    container.textContent = "Could not load the game.";
  });
