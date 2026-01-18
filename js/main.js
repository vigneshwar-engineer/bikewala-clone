// Main Logic

document.addEventListener('DOMContentLoaded', () => {
    // Check which page we are on
    const path = window.location.pathname;

    if (path.includes('bike-detail.html')) {
        loadBikeDetails();
    } else if (path.includes('reviews.html')) {
        renderReviewBikes(bikes);
        initCompare(); // Re-use initCompare if compare module is present (optional)
    } else if (path.includes('index.html') || path.endsWith('/')) {
        // Default to home page
        renderBikes(bikes);
        renderNews();
        initCompare(); // Initialize dropdowns

        // Add live search listener
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', handleSearch);
        }
    }
});

// --- Home Page Functions ---

const upcomingBikes = [
    {
        name: "KTM 390 Adventure R",
        expectedLaunch: "Jan 2026",
        expectedPrice: "₹ 3.80 Lakh",
        img: "https://image2url.com/r2/default/images/1768585235587-df2b18ff-8c46-4560-8233-42f7e3d695c1.jpg"
    },
    {
        name: "Royal Enfield Bullet 650",
        expectedLaunch: "Jan 2026",
        expectedPrice: "₹ 2.80 Lakh",
        img: "https://image2url.com/r2/default/images/1768583976325-1f617159-2fa4-4858-8c52-af5be4e9c01c.jpg"
    },
    {
        name: "Honda CBR300R",
        expectedLaunch: "Jan 2026",
        expectedPrice: "₹ 2.30 Lakh",
        img: "https://imgd.aeplcdn.com/1056x594/bw/models/honda-cbr-300r.jpg?20190103151915"
    },
    {
        name: "Benelli 402S",
        expectedLaunch: "Jan 2026",
        expectedPrice: "₹ 2.50 Lakh",
        img: "https://image2url.com/r2/default/images/1768585465635-67cf0dc7-4189-48c0-af1f-cad9a5db53c9.jpg"
    },
    {
        name: "Royal Enfield Flying Flea C6",
        expectedLaunch: "Jan 2026",
        expectedPrice: "₹ 2.50 Lakh",
        img: "https://image2url.com/r2/default/images/1768584712443-56adb9cc-d98b-4b5b-a606-0119762ff7b3.jpg"
    },
    {
        name: "Yamaha AEROX-E",
        expectedLaunch: "Jan 2026",
        expectedPrice: "₹ 2.90 Lakh",
        img: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/136217/x350-right-front-three-quarter.jpeg?isig=0"
    },
    {
        name: "Oben O100 Electric",
        expectedLaunch: "Jan 2026",
        expectedPrice: "₹ 99,000",
        img: "https://image2url.com/r2/default/images/1768584271444-b2bcbd7f-43fd-438f-8f3d-a95448d1cf00.jpg"
    },
    {
        name: "Yamaha YZF MT-07",
        expectedLaunch: "Jan 2026",
        expectedPrice: "₹ 8.50 Lakh",
        img: "https://image2url.com/r2/default/images/1768584271444-b2bcbd7f-43fd-438f-8f3d-a95448d1cf00.jpg"
    },
    {
        name: "Hero Karizma XMR 250",
        expectedLaunch: "Feb 2026",
        expectedPrice: "₹ 2.10 Lakh",
        img: "https://image2url.com/r2/default/images/1768643958167-88ec555f-1d9c-410f-9c39-23e13659fbb2.jpg"
    },
    {
        name: "Yamaha YZF R9",
        expectedLaunch: "Mar 2026",
        expectedPrice: "₹ 12.50 Lakh",
        img: "https://image2url.com/r2/default/images/1768643958167-88ec555f-1d9c-410f-9c39-23e13659fbb2.jpg"
    },
    {
        name: "RE Scrambler 450",
        expectedLaunch: "Mar 2026",
        expectedPrice: "₹ 2.70 Lakh",
        img: "https://image2url.com/r2/default/images/1768587476394-42bfa0c9-a909-43c3-9e4c-1cfd23c21f9e.jpg"
    }
];

function renderNews() {
    const newsGrid = document.getElementById('newsGrid');
    if (!newsGrid) return;

    upcomingBikes.forEach(bike => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${bike.img}" alt="${bike.name}" class="card-img">
            <div class="card-content">
                <div class="card-title">${bike.name}</div>
                <div class="card-price" style="font-size: 14px; color: #666;">Expected: ${bike.expectedPrice}</div>
                <div class="card-details">
                    <span>Launch: ${bike.expectedLaunch}</span>
                </div>
            </div>
        `;
        newsGrid.appendChild(card);
    });
}

function renderBikes(list) {
    const grid = document.getElementById('bikeGrid');
    if (!grid) return;

    grid.innerHTML = '';

    if (list.length === 0) {
        grid.innerHTML = '<p style="text-align:center; width:100%; grid-column: 1/-1;">No bikes found matching your criteria.</p>';
        return;
    }

    list.forEach(bike => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${bike.img}" alt="${bike.name}" class="card-img">
            <div class="card-content">
                <div class="card-title">${bike.name}</div>
                <div class="card-price">${bike.price}</div>
                <div class="card-details">
                    <span>${bike.engine}</span>
                    <span>${bike.mileage}</span>
                </div>
                <a href="bike-detail.html?id=${bike.id}" class="view-btn">View Offers</a>
            </div>
        `;
        grid.appendChild(card);
    });
}

function handleSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = bikes.filter(bike =>
        bike.name.toLowerCase().includes(query) ||
        bike.brand.toLowerCase().includes(query)
    );
    renderBikes(filtered);
}

function filterBikes(criteria, value) {
    // Visual active state for buttons
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if (criteria === 'all') {
        renderBikes(bikes);
        return;
    }

    let filtered = [];

    if (criteria === 'brand') {
        filtered = bikes.filter(bike => bike.brand === value);
    } else if (criteria === 'type') {
        filtered = bikes.filter(bike => bike.type === value);
    } else if (criteria === 'budget') {
        // Simple logic for budget demo: "Under 2 Lakh"
        // In real app, we'd parse the price string.
        // Here we'll just filter bikes known to be cheaper for the demo.
        filtered = bikes.filter(bike => {
            const priceVal = parseFloat(bike.price.replace(/[^\d.]/g, ''));
            // Assuming price string format "1.93 Lakh" -> 1.93
            // If "95,219", then 95219, need to normalize.

            // Normalize for demo: if includes 'Lakh', * 100000.
            let numPrice = priceVal;
            if (bike.price.includes('Lakh')) {
                numPrice = priceVal * 100000;
            }
            return numPrice < 150000; // 1.5 Lakh
        });
    }

    renderBikes(filtered);
}

// --- Detail Page Functions ---

function loadBikeDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id')); // Get ID from URL

    const bike = bikes.find(b => b.id === id);

    if (bike) {
        document.getElementById('detailName').textContent = bike.name;
        document.getElementById('detailPrice').textContent = bike.price;
        document.getElementById('detailImg').src = bike.img;

        // Fill Specs
        document.getElementById('specEngine').textContent = bike.engine;
        document.getElementById('specMileage').textContent = bike.mileage;
        document.getElementById('specPower').textContent = bike.power;
        document.getElementById('specWeight').textContent = bike.weight;
        document.getElementById('specType').textContent = bike.type;

        // Bind Review Button
        const reviewBtn = document.getElementById('btnReadReviews');
        if (reviewBtn) {
            reviewBtn.onclick = () => openReviewModal(bike.id, bike.name);
        }
    } else {
        document.querySelector('.detail-container').innerHTML = '<h2>Bike not found!</h2>';
    }
}


// --- Compare Section Functions ---

function initCompare() {
    const select1 = document.getElementById('bikeSelect1');
    const select2 = document.getElementById('bikeSelect2');

    if (!select1 || !select2) return;

    // Populate dropdowns
    bikes.forEach(bike => {
        const option1 = document.createElement('option');
        option1.value = bike.id;
        option1.textContent = bike.name;
        select1.appendChild(option1);

        const option2 = document.createElement('option');
        option2.value = bike.id;
        option2.textContent = bike.name;
        select2.appendChild(option2);
    });
}

function handleCompare() {
    const id1 = parseInt(document.getElementById('bikeSelect1').value);
    const id2 = parseInt(document.getElementById('bikeSelect2').value);
    const resultDiv = document.getElementById('compareResult');

    if (!id1 || !id2) {
        resultDiv.innerHTML = '<p style="text-align:center; color: red;">Please select two different bikes to compare.</p>';
        return;
    }

    if (id1 === id2) {
        resultDiv.innerHTML = '<p style="text-align:center; color: red;">Please select different bikes to compare.</p>';
        return;
    }

    const bike1 = bikes.find(b => b.id === id1);
    const bike2 = bikes.find(b => b.id === id2);

    if (bike1 && bike2) {
        renderComparison(bike1, bike2);
    }
}

function renderComparison(b1, b2) {
    const resultDiv = document.getElementById('compareResult');

    // Create Table HTML
    const html = `
        <table class="compare-table">
            <thead>
                <tr>
                    <th>Feature</th>
                    <th class="compare-bike-name">${b1.name}</th>
                    <th class="compare-bike-name">${b2.name}</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Image</td>
                    <td><img src="${b1.img}" alt="${b1.name}"></td>
                    <td><img src="${b2.img}" alt="${b2.name}"></td>
                </tr>
                <tr>
                    <td>Price</td>
                    <td>${b1.price}</td>
                    <td>${b2.price}</td>
                </tr>
                <tr>
                    <td>Brand</td>
                    <td>${b1.brand}</td>
                    <td>${b2.brand}</td>
                </tr>
                 <tr>
                    <td>Type</td>
                    <td>${b1.type}</td>
                    <td>${b2.type}</td>
                </tr>
                <tr>
                    <td>Engine</td>
                    <td>${b1.engine}</td>
                    <td>${b2.engine}</td>
                </tr>
                <tr>
                    <td>Mileage</td>
                    <td>${b1.mileage}</td>
                    <td>${b2.mileage}</td>
                </tr>
                <tr>
                    <td>Power</td>
                    <td>${b1.power}</td>
                    <td>${b2.power}</td>
                </tr>
                 <tr>
                    <td>Weight</td>
                    <td>${b1.weight}</td>
                    <td>${b2.weight}</td>
                </tr>
            </tbody>
        </table>
    `;

    resultDiv.innerHTML = html;
}

// --- EMI Calculator Functions ---

function openEMIModal() {
    const modal = document.getElementById('emiModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeEMIModal() {
    const modal = document.getElementById('emiModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('emiModal');
    if (event.target == modal) {
        closeEMIModal();
    }
}

function calculateEMI() {
    const loanAmount = parseFloat(document.getElementById('loanAmount').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value);
    const resultDiv = document.getElementById('emiResult');

    if (!loanAmount || !interestRate || loanAmount <= 0 || interestRate < 0) {
        resultDiv.innerHTML = '<p style="color: red; text-align: center;">Please enter valid positive values.</p>';
        return;
    }

    const tenures = [12, 24, 36, 48, 60]; // Months
    let tableHtml = `
        <table class="emi-table">
            <thead>
                <tr>
                    <th>Tenure (Months)</th>
                    <th>EMI (₹)</th>
                </tr>
            </thead>
            <tbody>
    `;

    // Monthly Interest Rate
    const r = interestRate / 12 / 100;

    tenures.forEach(months => {
        // EMI Formula = [P x R x (1+R)^N]/[(1+R)^N-1]
        let emi = 0;
        if (interestRate === 0) {
            emi = loanAmount / months;
        } else {
            emi = (loanAmount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
        }

        tableHtml += `
            <tr>
                <td>${months}</td>
                <td>₹ ${Math.round(emi).toLocaleString('en-IN')}</td>
            </tr>
        `;
    });

    tableHtml += `
            </tbody>
        </table>
    `;


    resultDiv.innerHTML = tableHtml;
}

// --- Review Page Functions ---

function renderReviewBikes(list) {
    const grid = document.getElementById('reviewBikeGrid');
    if (!grid) return;

    grid.innerHTML = '';

    list.forEach(bike => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${bike.img}" alt="${bike.name}" class="card-img">
            <div class="card-content">
                <div class="card-title">${bike.name}</div>
                <div class="card-price">${bike.price}</div>
                <button onclick="openReviewModal('${bike.id}', '${bike.name}')" class="view-btn">Read Reviews</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openReviewModal(bikeId, bikeName) {
    const modal = document.getElementById('reviewModal');
    const title = document.getElementById('reviewModalTitle');
    const list = document.getElementById('reviewList');

    if (modal && title && list) {
        title.innerHTML = `Reviews for <span style="color: #d8232a;">${bikeName}</span>`;
        list.innerHTML = ''; // Clear previous

        const reviews = generateReviews(bikeName);

        reviews.forEach(review => {
            const item = document.createElement('div');
            item.className = 'review-item';

            // Generate Stars HTML
            let stars = '';
            for (let i = 0; i < 5; i++) {
                stars += i < review.rating ? '★' : '☆';
            }

            item.innerHTML = `
                <div class="review-header">
                    <span class="review-user">${review.user}</span>
                    <span class="review-stars">${stars}</span>
                </div>
                <div class="review-text">"${review.comment}"</div>
            `;
            list.appendChild(item);
        });

        modal.style.display = 'flex';
    }
}

function closeReviewModal() {
    const modal = document.getElementById('reviewModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Generate 5-10 Dummy Reviews
function generateReviews(bikeName) {
    const users = ["Rider_Max", "BikeLover99", "SpeedDemon", "Tourer_Pro", "MotoGeek", "HighwayStar", "CityRider", "DesiBiker", "CruiserFan", "AdrenalineJunkie"];
    const comments = [
        `Absolute beast! The ${bikeName} handles like a dream.`,
        "Great mileage for city commutes, very satisfied.",
        "A bit heavy on the corners but stable on highways.",
        "Value for money. The engine is super smooth.",
        "Looks 10/10. Performance 9/10. Suspension could be better.",
        "Best purchase of my life. Highly recommend!",
        "Service costs are reasonable. Good build quality.",
        "The pickup is insane!",
        "Comfortable seating for long rides.",
        "Breaking power is top notch."
    ];

    const count = Math.floor(Math.random() * 4) + 7; // 7 to 10
    const reviews = [];

    for (let i = 0; i < count; i++) {
        reviews.push({
            user: users[Math.floor(Math.random() * users.length)],
            rating: 5, // Request asked for 5 star ratings specifically, or generally high? "star ratings for 5 stars". I will vary slightly 4-5 for realism or stick to 5 as requested? "star ratings for 5 stars" -> likely means out of 5 stars. I'll make them 4 or 5.
            comment: comments[Math.floor(Math.random() * comments.length)]
        });
    }
    return reviews;
}

// Close review modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('reviewModal');
    if (modal && event.target == modal) {
        closeReviewModal();
    }
    // Also handle EMI modal here if needed, but allow multiple exist
    const emiModal = document.getElementById('emiModal');
    if (emiModal && event.target == emiModal) {
        closeEMIModal();
    }
}
