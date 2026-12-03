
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
function showResearchDetails(topic) {
    if (topic === "institutions") {
        alert("Political Institutions: Explore how governments, legislatures, courts, and other institutions operate.");
    }
    else if (topic === "policy") {
    alert("Public Policy: Study how governments create policies to address public issues.");
}
    else if (topic === "international") {
    alert("International Relations: Explore diplomacy, international organizations, and relationships between countries.");
}
}
