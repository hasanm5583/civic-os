// RESEARCH LIBRARY SEARCH
function searchResearch() {
    const searchInput = document.getElementById("researchSearch");
    const searchText = searchInput.value.toLowerCase();

    const researchCards = document.querySelectorAll("#research .card");

    researchCards.forEach(function(card) {
        const cardText = card.textContent.toLowerCase();

        if (cardText.includes(searchText)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}


// RESEARCH DETAIL PANELS
function showResearchDetails(topic) {
    const panel = document.getElementById("researchDetails");

    if (topic === "institutions") {
        panel.innerHTML = `
            <h3>Political Institutions</h3>
            <p>Study how legislatures, courts, executives, and other institutions organize and exercise government authority.</p>
        `;
    }
    else if (topic === "policy") {
        panel.innerHTML = `
            <h3>Public Policy</h3>
            <p>Explore how governments identify public problems, develop solutions, and evaluate their effects.</p>
        `;
    }
    else if (topic === "international") {
        panel.innerHTML = `
            <h3>International Relations</h3>
            <p>Explore diplomacy, international organizations, cooperation, and relationships between countries.</p>
        `;
    }
}
