/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;


function createFreelancer() {
    return {
        name: NAMES[Math.floor(Math.random() * NAMES.length)],
        occupation: OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)],
        rate: Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) + PRICE_RANGE.min

    };
}

const freelancers = [];

for (let i = 0; i < NUM_FREELANCERS; i++) {
    freelancers.push(createFreelancer());
}

function getAverageRate(arr) {
    let total = 0;
    for (let f of array) {
        total += f.rate;
    }
    return total / array.length;
}
// Render data:
function render() {
    const tbody = document.querySelector("#freelancers");
    const avgE1 = document.querySelector("#average");

    tbody.innerHTML = "";
    freelancers.forEach(f => {
        const tr = document.createElement("tr");  // Make new table row

        tr.innerHTML = `
        <td>${f.name}</td>
        <td>${f.occupation}</td>
        <td>$${f.rate}</td>
        `;

        tbody.appendChild(tr);
    });

    let averageRate = getAverageRate(freelancers);
    avgE1.textContent = `The average rate is $${averageRate.toFixed(2)}`;
    
}
render();