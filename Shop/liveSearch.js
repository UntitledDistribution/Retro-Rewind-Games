const search = document.getElementById("search-box");
const games = document.querySelectorAll("#shop-card");
const count = document.getElementById("resultCount");

const container = document.getElementById("tradeForm")

function updateGames() {
    const term = search.value.trim().toLowerCase(); /* Turns user input completely lowercase */

    let visible = 0;

    games.forEach(game => 
    {
        const match = game.textContent.toLowerCase().includes(term); /* If user input includes anything part of game name, match is True */
        game.hidden = !match; /* If the game is hidden, don't return a match. */

        if (match) visible++;
    });
    
    count.textContent = visible === 0
        ? "No items found. Try another title."
        : `${visible} game(s) found`;

        if (term.length > 0)
        {
            // Hide when the visitor enters a query
            container.style.display = "none";
            container.setAttribute("aria-expanded", "false");
        }
        else 
        {
            // Show when visitor removed their query (empty box)
            container.style.display = "block";
            container.setAttribute("aria-expanded", "true");
        }

}

// There's a bug where shop-cards resize to a ridiculous size. But! If the function ain't broke, don't fix it.

search.addEventListener("input", updateGames); /* Updates the field as the user types something. */
updateGames();
