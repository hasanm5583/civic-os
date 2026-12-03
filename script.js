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


// GOVERNMENT TRACKER DETAILS
function showGovernmentDetails(branch) {
    const panel = document.getElementById("governmentDetails");

    if (branch === "executive") {
        panel.innerHTML = `
            <h3>Executive Branch</h3>
            <p>The executive branch carries out and enforces laws. It includes the President and executive departments in the United States federal government.</p>
        `;
    }
    else if (branch === "legislative") {
        panel.innerHTML = `
            <h3>Legislative Branch</h3>
            <p>The legislative branch makes federal laws. In the United States, Congress consists of the Senate and the House of Representatives.</p>
        `;
    }
    else if (branch === "judicial") {
        panel.innerHTML = `
            <h3>Judicial Branch</h3>
            <p>The judicial branch interprets laws and resolves legal disputes. The federal court system includes the Supreme Court and lower federal courts.</p>
        `;
    }
}
