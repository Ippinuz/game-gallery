// To add a new platform: create assets/data/<name>.json and add the name here.
const DATA_FILES = ["playstation", "xbox", "xbox-360", "pc"];

function loadGames() {
  return Promise.all(
    DATA_FILES.map((name) =>
      fetch(`assets/data/${name}.json`).then((res) => {
        if (!res.ok) {
          throw new Error(`Could not load assets/data/${name}.json`);
        }
        return res.json();
      })
    )
  ).then((lists) => lists.flat());
}

function cloneTemplate(id) {
  return document.getElementById(id).content.cloneNode(true);
}

// Fills every [data-field] inside root with the matching value of the game.
// No value: the element hides, or its whole card when it is inside a [data-card].
function fillFields(root, game) {
  root.querySelectorAll("[data-field]").forEach((el) => {
    const value = game[el.dataset.field];

    if (value == null || value === "") {
      (el.closest("[data-card]") ?? el).hidden = true;
      return;
    }

    if (el instanceof HTMLImageElement) {
      el.src = value;
      el.alt = game.name;
    } else {
      el.textContent = value;
      el.dataset.value = value;
    }
  });
}
