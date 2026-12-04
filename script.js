// ======================================
// RESEARCH LIBRARY SEARCH
// ======================================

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


// ======================================
// RESEARCH DETAIL PANELS
// ======================================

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


// ======================================
// GOVERNMENT TRACKER DETAILS
// ======================================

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


// ======================================
// LEGISLATIVE TRACKER DETAILS
// ======================================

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


// ======================================
// LEGISLATIVE BILL STATUS UPDATES
// ======================================

function updateBillStatus(bill) {
    const select = document.getElementById(bill + "Select");
    const status = document.getElementById(bill + "Status");

    if (!select || !status) {
        return;
    }

    status.textContent = select.value;
}


// ======================================
// VOTING ANALYSIS
// ======================================

function analyzeVotes() {
    const yesVotes = 60;
    const noVotes = 30;
    const abstentions = 10;

    const totalVotes = yesVotes + noVotes + abstentions;

    const yesPercentage = (yesVotes / totalVotes) * 100;
    const noPercentage = (noVotes / totalVotes) * 100;
    const abstainPercentage = (abstentions / totalVotes) * 100;

    const results = document.getElementById("votingAnalysis");

    results.innerHTML = `
        <h4>Voting Analysis Results</h4>

        <p>Total Votes: ${totalVotes}</p>

        <p>Yes: ${yesPercentage}%</p>
        <p>No: ${noPercentage}%</p>
        <p>Abstain: ${abstainPercentage}%</p>

        <p>
            The Education Access Act received more Yes votes
            than No votes in this demonstration.
        </p>

        <p>Data status: Fictional demonstration data</p>
    `;
}


// ======================================
// POLICY ANALYSIS DETAILS
// ======================================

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


// ======================================
// POLICY COMPARISON
// ======================================

function comparePolicies() {
    const first = document.getElementById("policyOne").value;
    const second = document.getElementById("policyTwo").value;

    const policies = {
        education: {
            name: "Education Policy",
            description: "Focuses on schools, education funding, teaching standards, and access to learning."
        },
        economic: {
            name: "Economic Policy",
            description: "Focuses on taxation, employment, public spending, and economic development."
        },
        environmental: {
            name: "Environmental Policy",
            description: "Focuses on climate change, conservation, pollution, and environmental protection."
        },
        healthcare: {
            name: "Healthcare Policy",
            description: "Focuses on healthcare systems, public health, and access to medical services."
        }
    };

    const results = document.getElementById("comparisonResults");

    if (first === second) {
        results.innerHTML = "<p>Please select two different policy areas.</p>";
        return;
    }

    results.innerHTML = `
        <h3>Comparison Results</h3>

        <h4>${policies[first].name}</h4>
        <p>${policies[first].description}</p>

        <h4>${policies[second].name}</h4>
        <p>${policies[second].description}</p>
    `;
}


// ======================================
// GOVERNMENT BUDGET CALCULATOR
// ======================================

function calculateBudget() {
    const education = Number(document.getElementById("educationBudget").value);
    const healthcare = Number(document.getElementById("healthcareBudget").value);
    const defense = Number(document.getElementById("defenseBudget").value);
    const infrastructure = Number(document.getElementById("infrastructureBudget").value);
    const safety = Number(document.getElementById("safetyBudget").value);

    const totalBudget = 100;

    const categories = [
        { name: "Education", amount: education },
        { name: "Healthcare", amount: healthcare },
        { name: "Defense", amount: defense },
        { name: "Infrastructure", amount: infrastructure },
        { name: "Public Safety", amount: safety }
    ];

    const results = document.getElementById("budgetResults");
    const chart = document.getElementById("budgetChart");

    if (categories.some(item =>
        !Number.isFinite(item.amount) || item.amount < 0
    )) {
        results.innerHTML = "<p>Please enter valid, non-negative spending amounts.</p>";
        chart.innerHTML = "";
        return;
    }

    const totalSpent = categories.reduce(
        (sum, item) => sum + item.amount, 0
    );

    const remaining = totalBudget - totalSpent;

    results.innerHTML = `
        <h4>Budget Results</h4>
        <p>Total Spending: $${totalSpent} Billion</p>
        <p>Remaining Budget: $${remaining} Billion</p>
    `;

    const largestAmount = Math.max(
        ...categories.map(item => item.amount),
        1
    );

    chart.innerHTML = `
        <h3>Spending Breakdown</h3>

        ${categories.map(item => {
            const width = (item.amount / largestAmount) * 100;

            return `
                <div class="budget-chart-row">
                    <div class="budget-chart-label">
                        <span>${item.name}</span>
                        <span>$${item.amount}B</span>
                    </div>

                    <div class="budget-chart-track">
                        <div class="budget-chart-bar"
                             style="width: ${width}%;">
                        </div>
                    </div>
                </div>
            `;
        }).join("")}
    `;
}
