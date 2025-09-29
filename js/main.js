
const cards = document.querySelectorAll('.card');
const links = document.querySelectorAll('.link');

// Fecth data from JSON file
fetch('data.json')
.then((Response) => Response.json())
.then((data) => {
    // Loop through each card and update the content
    cards.forEach((card, index) => {
        const title = card.querySelector('.card-type');
        const current = card.querySelector('.current-hours');
        const previous = card.querySelector('.previous-hours');

        // Update the content based on the selected time frame
        title.textContent = data[index].title;
        current.textContent = data[index].timeframes.weekly.current + "hrs";
        previous.textContent =
        "Last Week - " + data[index].timeframes.weekly.previous + "hrs";

        // Link event listeners
        links.forEach((link) => {
            link.addEventListener("click", (e) => {
                e.preventDefault(); // Prevent default link behavior

                const timeframe = link.getAttribute("data-timeframe");
                current.textContent =
                data[index].timeframes[timeframe].current + "hrs";
                const reducedName = timeframe.replace(/ly$/i, "");
                const goodName = reducedName.replace(/i/i, "y");

                previous.textContent =
                "Last " +
                goodName +
                " - " +
                data[index].timeframes[timeframe].previous + "hrs";
                links.forEach((link => link.classList.remove("activated")));
                link.classList.add("activated");
            });
        });
    });
})

.catch((Error) => console.error(Error));