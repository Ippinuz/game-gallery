const gallery = document.getElementById("gallery");
const emptyMessage = document.getElementById("empty");
const search = document.getElementById("search");
const filterPlatform = document.getElementById("filter-platform");
const filterYear = document.getElementById("filter-year");
const filterStatus = document.getElementById("filter-status");

let allGames = [];

function createCard(game) {
  const card = cloneTemplate("card-template");
  fillFields(card, game);
  card.querySelector(".card-link").href = `game.html?id=${encodeURIComponent(game.id)}`;
  card.querySelector(".card-link").dataset.status = game.status;
  return card;
}

function render(list) {
  gallery.replaceChildren(...list.map(createCard));
  emptyMessage.hidden = list.length > 0;
}

function applyFilters() {
  const text = search.value.toLowerCase();
  const platform = filterPlatform.value;
  const year = filterYear.value;
  const status = filterStatus.value;

  render(
    allGames.filter(
      (game) =>
        game.name.toLowerCase().includes(text) &&
        (platform === "" || game.platform === platform) &&
        (year === "" || String(game.year) === year) &&
        (status === "" || game.status === status)
    )
  );
}

function fillSelect(select, values) {
  select.append(...values.map((value) => new Option(value, value)));
}

loadGames()
  .then((games) => {
    allGames = games;

    fillSelect(filterPlatform, [...new Set(games.map((g) => g.platform))]);
    fillSelect(
      filterYear,
      [...new Set(games.map((g) => g.year).filter(Boolean))].sort((a, b) => b - a)
    );
    fillSelect(filterStatus, [...new Set(games.map((g) => g.status).filter(Boolean))]);
    render(allGames);
  })
  .catch((error) => {
    console.error(error);
    document.getElementById("load-error").hidden = false;
  });

search.addEventListener("input", applyFilters);
filterPlatform.addEventListener("change", applyFilters);
filterYear.addEventListener("change", applyFilters);
filterStatus.addEventListener("change", applyFilters);
