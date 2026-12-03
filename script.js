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
            <p>The legislative branch makes federal laws. Congress consists of the Senate and House of Representatives.</p>
        `;
    }
    else if (branch === "judicial") {
        panel.innerHTML = `
            <h3>Judicial Branch</h3>
            <p>The judicial branch interprets laws and resolves legal disputes. The federal court system includes the Supreme Court and lower federal courts.</p>
        `;
    }
}


// LEGISLATIVE TRACKER DETAILS
function showLegislationDetails(topic) {
    const panel = document.getElementById("legislationDetails");

    if (topic === "bills") {
        panel.innerHTML = `
            <h3>Proposed Bills</h3>
            <p>Explore how proposed bills are introduced, reviewed, debated, and considered for approval. The examples in CIVIC OS are demonstration data.</p>
        `;
    }
    else if (topic === "committees") {
        panel.innerHTML = `
            <h3>Legislative Committees</h3>
            <p>Committees examine proposed legislation, hold discussions, and may recommend changes before a bill reaches the full legislative chamber.</p>
        `;
    }
    else if (topic === "voting") {
        panel.innerHTML = `
            <h3>Voting Records</h3>
            <p>Voting records show how legislators vote on proposed laws. CIVIC OS currently uses example voting information, not verified live records.</p>
        `;
    }
}


// POLICY ANALYSIS DETAILS
function showPolicyDetails(topic) {
    const panel = document.getElementById("policyDetails");

    if (topic === "education") {
        panel.innerHTML = `
            <h3>Education Policy</h3>
            <p>Explore how governments shape schools, education funding, teaching standards, and access to learning.</p>
        `;
    }
    else if (topic === "economic") {
        panel.innerHTML = `
            <h3>Economic Policy</h3>
            <p>Study how governments use taxation, public spending, employment programs, and economic regulations.</p>
        `;
    }
    else if (topic === "environmental") {
        panel.innerHTML = `
            <h3>Environmental Policy</h3>
            <p>Explore government approaches to climate change, conservation, pollution, and environmental protection.</p>
        `;
    }
    else if (topic === "healthcare") {
        panel.innerHTML = `
            <h3>Healthcare Policy</h3>
            <p>Study healthcare systems, public health programs, access to medical services, and healthcare policy decisions.</p>
        `;
    }
}
