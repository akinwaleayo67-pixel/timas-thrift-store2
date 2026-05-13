const products = [
    { id: 1, name: "Vintage Oversized Hoodie", price: "12,000", description: "Soft, heavy-weight cotton. Perfect for cool evenings.", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400" },
    { id: 2, name: "Classic Denim Jacket", price: "18,500", description: "Authentic vintage wash denim with reinforced stitching.", img: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400" },
    { id: 3, name: "Retro Graphic Tee", price: "6,000", description: "100% organic cotton with a 90s inspired print.", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400" },
    { id: 4, name: "Cargo Pants", price: "10,000", description: "Multi-pocket utility pants in a slim-fit cut.", img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400" }
];

let cartCount = 0;

function renderStore(filter = "") {
    document.getElementById('product-details').style.display = "none";
    const container = document.getElementById('products');
    container.style.display = "grid";
    container.innerHTML = "";

    const filtered = products.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()));

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = "product-card";
        card.innerHTML = `
            <div class="badge">New</div>
            <img src="${item.img}" alt="${item.name}" onclick="showDetails(${item.id})">
            <div class="card-info">
                <h3>${item.name}</h3>
                <p class="price">₦${item.price}</p>
                <button onclick="addToCart()">Add to Cart</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function showDetails(id) {
    const item = products.find(p => p.id === id);
    const mainStore = document.getElementById('products');
    const detailsView = document.getElementById('product-details');

    mainStore.style.display = "none";
    detailsView.style.display = "block";

    detailsView.innerHTML = `
        <button onclick="renderStore()" style="margin-bottom:20px; background:none; color:#333; text-decoration:underline; width:auto;">← Back to Shop</button>
        <img src="${item.img}" style="width:100%; border-radius:15px;">
        <h2 style="margin-top:20px;">${item.name}</h2>
        <p class="price" style="font-size:1.5rem;">₦${item.price}</p>
        <p style="color:#666; line-height:1.6;">${item.description}</p>
        <button onclick="addToCart()" style="padding:15px; font-size:1rem;">Add to Cart</button>
    `;
}

function addToCart() {
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;
}

document.getElementById('search').addEventListener('input', (e) => {
    renderStore(e.target.value);
});

renderStore();
