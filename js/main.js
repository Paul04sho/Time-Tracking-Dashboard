const cards = document.querySelectorAll('.card');
const links = document.querySelectorAll('.link');

let data = [];

// Charger les données
fetch('data.json')
  .then(res => res.json())
  .then(json => {
    data = json;
    updateCards("weekly"); // valeur par défaut
  })
  .catch(err => console.error(err));

// Fonction qui met à jour toutes les cartes selon timeframe
function updateCards(timeframe) {
  cards.forEach((card, index) => {
    const title = card.querySelector('.card-type');
    const current = card.querySelector('.current-hours');
    const previous = card.querySelector('.previous-hours');

    title.textContent = data[index].title;
    current.textContent = data[index].timeframes[timeframe].current + "hrs";

    let timeframeLabel = "";
    if (timeframe === "daily") timeframeLabel = "Day";
    if (timeframe === "weekly") timeframeLabel = "Week";
    if (timeframe === "monthly") timeframeLabel = "Month";

    previous.textContent = `Last ${timeframeLabel} - ${data[index].timeframes[timeframe].previous}hrs`;
  });
}

// Ajouter les listeners UNE seule fois
links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const timeframe = link.dataset.timeframe;

    // toggle état actif
    links.forEach(l => l.classList.remove("activated"));
    link.classList.add("activated");

    // maj affichage
    updateCards(timeframe);
  });
});
