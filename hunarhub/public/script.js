// Load and display services on index.html
let allServices = [];
let cardBox = document.getElementById('serviceCards');

if (cardBox) {
    fetch('/services')
        .then(res => res.json())
        .then(data => {
            allServices = data;
            displayServices(data);
        })
        .catch(() => {
            cardBox.innerHTML = '<p style="color:#999;padding:20px;">Could not load services. Is the server running?</p>';
        });
}

function displayServices(list) {
    if (!cardBox) return;
    if (list.length === 0) {
        cardBox.innerHTML = '<p style="color:#999;padding:20px;">No services found.</p>';
        return;
    }
    cardBox.innerHTML = list.map(s => `
        <div class="card" onclick="window.location.href='product.html?id=${s.id}'">
            <img src="${s.image || 'https://via.placeholder.com/260x160?text=No+Image'}"
                 alt="${s.service}"
                 onerror="this.src='https://via.placeholder.com/260x160?text=No+Image'">
            <div class="card-body">
                <h4>${s.name}</h4>
                <p>${s.service}</p>
                <span class="card-category">${s.category}</span>
                <span class="card-price">₹${s.price}</span>
                <a class="card-btn" href="product.html?id=${s.id}" onclick="event.stopPropagation()">View Details</a>
            </div>
        </div>
    `).join('');
}

// Search
let searchBox = document.getElementById('searchbox');
if (searchBox) {
    searchBox.addEventListener('input', function() {
        let q = this.value.toLowerCase();
        displayServices(allServices.filter(s =>
            s.name.toLowerCase().includes(q) ||
            s.service.toLowerCase().includes(q) ||
            s.category.toLowerCase().includes(q)
        ));
    });
}

// Category filter
document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        let cat = this.getAttribute('data-category');
        displayServices(cat === 'all' ? allServices : allServices.filter(s => s.category === cat));
    });
});