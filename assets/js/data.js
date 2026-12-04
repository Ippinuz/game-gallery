// To add a new platform: create assets/data/<name>.json and add the name here.
const DATA_FILES = ["playstation", "xbox", "pc"];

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
