let opportunities = [];

fetch("opportunities.json")
    .then(response => response.json())
    .then(data => {
        opportunities = data;
        displayOpportunities(opportunities);
    });

function displayOpportunities(items, containerId = "opportunity-list") {
    const list = document.getElementById(containerId);

    list.innerHTML = "";

    items.forEach(opportunity => {
        list.innerHTML += `
        <div class="opportunity">
            <span class="tag">${opportunity.category}</span>
            <h3>${opportunity.name}</h3>
            <p>${opportunity.organization}</p>
            <p>🌐 ${opportunity.location} | ${opportunity.eligibility}</p>
            <a href="${opportunity.link}" target="_blank" rel="noopener noreferrer">Learn More</a>
        </div>
    `;
    })
}

const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");

searchButton.addEventListener("click", () => {
    const query = searchInput.value.toLowerCase().trim();

    if (query === "") {
        document.getElementById("search-results").innerHTML = "";
        return;
    }

    const filtered = opportunities.filter(opportunity =>
        opportunity.name.toLowerCase().includes(query) ||
        opportunity.organization.toLowerCase().includes(query) ||
        opportunity.category.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
        document.getElementById("search-results").innerHTML =
        "<p>No matching opportunities found.</p>";
    
    } else {
        displayOpportunities(filtered, "search-results");
    }
    
})

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchButton.click();
    }
});

const categoryCards = document.querySelectorAll(".categories .card");

categoryCards.forEach(card => {
    card.addEventListener("click", () => {
        const category = card.dataset.category;

        searchInput.value = category;
        searchButton.click();

        searchInput.scrollIntoView({ behavior: "smooth"});
    });
});