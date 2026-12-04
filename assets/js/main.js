const gallery = document.getElementById("gallery");
const search = document.getElementById("search");
const filterPlatform = document.getElementById("filter-platform");
const filterYear = document.getElementById("filter-year");
const filterStatus = document.getElementById("filter-status");

let allGames = [];

function render(list) {
  if (list.length === 0) {
    gallery.textContent = "No games found.";
    return;
  }

  gallery.innerHTML = list
    .map(
      (game) => `
    <a class="card-game-link" href="game.html?id=${game.id}">
      <article class="card-game">
        <div class="card-game-img">
          <img src="${game.grid}" alt="${game.name}" loading="lazy">
        </div>
        <div class="card-game-title">
          <h2>${game.name}</h2>
          <span>${game.platform}</span>
          <span>${game.year ?? ""}</span>
        </div>
      </article>
    </a>`
    )
    .join("");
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
  select.innerHTML += values.map((v) => `<option value="${v}">${v}</option>`).join("");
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
    gallery.textContent = "Could not load the games. Check the files in assets/data.";
  });

search.addEventListener("input", applyFilters);
filterPlatform.addEventListener("change", applyFilters);
filterYear.addEventListener("change", applyFilters);
filterStatus.addEventListener("change", applyFilters);
