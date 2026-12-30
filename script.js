let opportunities = [];
let savedOpportunities = JSON.parse(
    localStorage.getItem("savedOpportunities") || "[]"
);

fetch("opportunities.json")
    .then(response => response.json())
    .then(data => {
        opportunities = data;
        displayOpportunities(opportunities.slice(0,4));
        displaySavedOpportunities();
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
            <p>${opportunity.description}</p>
            <p>💰 ${opportunity.cost}</p>
            <p>🗓️ ${opportunity.deadline}</p>
            <a href="${opportunity.link}" target="_blank" rel="noopener noreferrer">Learn More</a>
            <button class="save-button" data-id="${opportunity.id}">
                ${savedOpportunities.includes(opportunity.id) ? "⭐ Saved" : "☆ Save"}
            </button>
        </div>
    `;
    })
}

const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");

searchButton.addEventListener("click", () => {
    const query = searchInput.value.toLowerCase().trim();

    const category = document.getElementById("category-filter").value;
    const location = document.getElementById("location-filter").value;
    const cost = document.getElementById("cost-filter").value;

    const filtered = opportunities.filter(opportunity => {
        const matchesSearch =
            opportunity.name.toLowerCase().includes(query) ||
            opportunity.organization.toLowerCase().includes(query) ||
            opportunity.category.toLowerCase().includes(query) ||
            opportunity.description.toLowerCase().includes(query) ||
            opportunity.eligibility.toLowerCase().includes(query) ||
            opportunity.location.toLowerCase().includes(query);

        const matchesCategory = 
            category === "" || opportunity.category === category;
            
        const matchesLocation = 
            location === "" || opportunity.location === location;

        const matchesCost = 
            cost === "" || opportunity.cost === cost;
        
        return matchesSearch && matchesCategory &&
            matchesLocation && matchesCost;
    });

    if (filtered.length === 0) {
        document.getElementById("search-results").innerHTML =
            "<p>No matching opportunities found.</p>";

    } else {
        displayOpportunities(filtered, "search-results");
        document.getElementById("search-results").insertAdjacentHTML(
            "afterbegin",
            `<p class="result-count">${filtered.length} opportunities found</p>`
        );
    }
});

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchButton.click();
    }
});

const categoryCards = document.querySelectorAll(".categories .card");

categoryCards.forEach(card => {
    card.addEventListener("click", () => {
        const category = card.dataset.category;
        categoryCards.forEach(c => c.classList.remove("active"));
        card.classList.add("active");

        const filtered = opportunities.filter(opportunity =>
            opportunity.category === category
        );

        if (filtered.length === 0) {
            document.getElementById("category-results").innerHTML =
                "<p>No opportunities in this category yet.</p>";
        } else {
            displayOpportunities(filtered, "category-results");
        }
    });
});

document.addEventListener("click", event => {
    if (event.target.classList.contains("save-button")) {
        const id = Number(event.target.dataset.id);

        if (savedOpportunities.includes(id)) {
            savedOpportunities = savedOpportunities.filter(
                savedId => savedId !== id
            );
        } else {
            savedOpportunities.push(id);
        }

        localStorage.setItem(
            "savedOpportunities",
            JSON.stringify(savedOpportunities)
        );

        document.querySelectorAll(".save-button").forEach(button => {
            const buttonId = Number(button.dataset.id);

            button.textContent = savedOpportunities.includes(buttonId)
                ? "⭐ Saved" : "☆ Save";
        });

        displaySavedOpportunities();
    }
});

function displaySavedOpportunities() {
    const saved = opportunities.filter(opportunity =>
        savedOpportunities.includes(opportunity.id)
    );

    if (saved.length === 0) {
        document.getElementById("saved-list").innerHTML =
        "<p>You haven't saved any opportunities yet.</p>"
    
    } else {
        displayOpportunities(saved, "saved-list");
    }

}

const filters = document.querySelectorAll(".filters select");

filters.forEach(filter => {
    filter.addEventListener("change", () => {
        searchButton.click();
    });
});

document.getElementById("reset-filters").addEventListener("click", () => {
    filters.forEach(filter => {
        filter.value = "";
    });

    searchInput.value = "";
    document.getElementById("search-results").innerHTML = "";
});

