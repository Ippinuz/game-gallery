const container = document.getElementById("game");
const id = new URLSearchParams(location.search).get("id");

// Values for the optional "platforms" array in the JSON, e.g. ["steam", "xbox"].
const PLATFORM_ICONS = {
  steam: "ri-steam-fill",
  xbox: "ri-xbox-fill",
  playstation: "ri-playstation-fill",
  windows: "ri-windows-fill",
};

function createPlatformIcons(platforms = []) {
  return platforms
    .filter((name) => PLATFORM_ICONS[name])
    .map((name) => {
      const icon = document.createElement("i");
      icon.className = PLATFORM_ICONS[name];
      icon.title = name;
      return icon;
    });
}

loadGames()
  .then((games) => {
    const game = games.find((g) => g.id === id);

    if (!game) {
      document.getElementById("not-found").hidden = false;
      return;
    }

    document.title = game.name;

    const page = cloneTemplate("game-template");
    fillFields(page, game);
    page.querySelector(".game-platforms").append(...createPlatformIcons(game.platforms));
    container.replaceChildren(page);
  })
  .catch((error) => {
    console.error(error);
    document.getElementById("load-error").hidden = false;
  });
