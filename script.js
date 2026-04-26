const products = [
    // --- GPU (Ekran Kartları) ---
   wAe4DoAOC9J4C1sk1MTI4uLXloJzsAMztzzK4hev2ok6F+9F1fpNEVxhxXEL5zkcppdHyGSne551nNc1occ7HYTt7Vxq6hYYjdeBb5CEtqELFiEEKdSSF7HtcbgAEX2dqEK4PUaIC6VxCgR2yi1TBbLahCpbgQXMG5JLAuIWwjhYNy4AhCdxikkoQkgHYhrDHFRJ2AEhCFcdwGHNSoZnAgA4bkIWoybV0zCwu1RfeMPJUjmrqE6LdgQy5oQhC3KP/2Q==" },
    { id: 2, name: "ASUS ROG Strix RTX 4080 Super", category: "GPU", price: 3200, image: "https://m.media-amazon.com/images/I/81JmZJh4vyL.jpg" },
    { id: 3, name: "MSI Ventus 3X RTX 4070 Ti", category: "GPU", price: 1950, image: "https://storage-asset.msi.com/global/picture/product/product_16687528091e249f40b5449deaa29582dd4f0140a7.webp" },
    { id: 4, name: "Sapphire Pulse RX 7900 XTX", category: "GPU", price: 2100, image: "https://m.media-amazon.com/images/I/81cIjpP-uYL.jpg" },
    { id: 5, name: "Gigabyte Eagle RTX 4060 Ti", category: "GPU", price: 950, image: "https://static.gigabyte.com/StaticFile/Image/Global/c26fc1f1324abb7ef1865b86cefac9bf/Product/39532" },

    // --- CPU (Prosessorlar) ---
    { id: 6, name: "Intel Core i9-14900K Box", category: "CPU", price: 1280, image: "https://www.intel.com/content/dam/support/us/en/images/processors/97035-img2.png" },
    { id: 7, name: "AMD Ryzen 7 7800X3D", category: "CPU", price: 890, image: "https://www.amd.com/content/dam/amd/en/images/products/processors/ryzen/2505503-ryzen-7-7800x3d.jpg" },
    { id: 8, name: "Intel Core i7-14700K", category: "CPU", price: 920, image: "https://compstore.az/data/images/i7-14700k%201.jpg" },
    { id: 9, name: "AMD Ryzen 5 7600X", category: "CPU", price: 540, image: "https://m.media-amazon.com/images/I/51m7L9bQI8L.jpg" },
    { id: 10, name: "Intel Core i5-13400F", category: "CPU", price: 420, image: "https://media.arvutitark.ee/SJzGnBgVYfno8VinBdcutpczmEM=/trim/fit-in/800x800/filters:format(webp)/https%3A%2F%2Fcms.arvutitark.ee%2Fstorage%2Fmedia-hub-olev%2F2023%2F10%2F473522%2Fhpit-789_hpit_789_01.jpg" },

    // --- Monitorlar ---
    { id: 11, name: "Samsung Odyssey Neo G9 49\"", category: "Monitor", price: 3100, image: "https://image-us.samsung.com/SamsungUS/home/computing/monitors/gaming/04162024/LS49AG952NNXZA.jpg?$product-details-jpg$" },
    { id: 12, name: "Alienware AW3423DW OLED", category: "Monitor", price: 2250, image: "https://m.media-amazon.com/images/I/71Sv3iJmfHL._AC_UF894,1000_QL80_.jpg" },
    { id: 13, name: "LG UltraGear 27GP850-B", category: "Monitor", price: 850, image: "https://media.us.lg.com/transform/ecomm-PDPGallery-1100x730/0d1e62da-95ec-40e6-b2a3-0ef94b03aea3/md08000370-Z-01-jpg" },
    { id: 14, name: "ASUS Rog Strix Gaming 380hz", category: "Monitor", price: 680, image: "https://deltastore.az/_next/image?url=https%3A%2F%2Fdeltastoreimages.s3.eu-central-1.amazonaws.com%2FASUS-ROG-Strix-XG259QNS-2ZDIQv.webp&w=3840&q=100" },
    { id: 15, name: "MSI Optix MAG274QRF-QD", category: "Monitor", price: 790, image: "https://tap.azstatic.com/uploads/full/2025%2F12%2F16%2F08%2F49%2F33%2F6af19465-46e2-4b06-bec6-4513bccf9a68%2F67813_J_70dnEY0AQmtv9VaHJRMg.jpg" },

    // --- Motherboard (Ana Kartlar) ---
    { id: 16, name: "ASUS ROG Maximus Z790 Dark Hero", category: "Motherboard", price: 1450, image: "https://dlcdnwebimgs.asus.com/files/media/6E2741FD-9665-46E9-9D2B-1DAA67590550/v1/img/kv/pd.png" },
    { id: 17, name: "MSI MPG X670E Carbon WiFi", category: "Motherboard", price: 980, image: "https://www.vortez.net/articles_file/46371_msi%20x670e%20carbon%20wifi%20review%20-%20intro.jpg" },
    { id: 18, name: "Gigabyte Z790 AORUS ELITE AX", category: "Motherboard", price: 620, image: "https://static.gigabyte.com/StaticFile/Image/Global/83bf6ff72c82f5fb5b1b6838596339f8/ProductRemoveBg/34197" },
    { id: 19, name: "ASRock B650M Pro RS WiFi", category: "Motherboard", price: 380, image: "https://www.asrock.com/mb/photo/B650M%20Pro%20RS%20WiFi(M1).png" },

    // --- RAM & SSD ---
    { id: 20, name: "G.Skill Trident Z5 RGB 32GB 6000MHz", category: "RAM", price: 320, image: "https://m.media-amazon.com/images/I/71DiVTefKBL._AC_UF1000,1000_QL80_.jpg" },
    { id: 21, name: "Corsair Dominator Titanium 64GB", category: "RAM", price: 650, image: "https://www.scan.co.uk/images/products/xlarge/3552415-xl-a.jpg" },
    { id: 22, name: "Samsung 990 PRO 4TB NVMe", category: "SSD", price: 750, image: "https://microless.com/cdn/products/f1f031f21f3cefec56530c2161985d89-hi.jpg" },
    { id: 23, name: "Crucial T700 2TB Gen5 SSD", category: "SSD", price: 580, image: "https://m.media-amazon.com/images/I/51LpPKFIPCL.jpg" },

    // --- Aksesuarlar ---
    { id: 24, name: "Logitech G Pro X Superlight 2", category: "Mouse", price: 340, image: "https://computerlounge.co.nz/cdn/shop/articles/logitech-superlight-mouse_banner.webp?v=1731360697&width=1600" },
    { id: 25, name: "Razer DeathAdder v3 Pro", category: "Mouse", price: 310, image: "https://assets2.razerzone.com/images/og-image/razer-deathadder-v3-pro-og-image.png" },
    { id: 26, name: "SteelSeries Apex Pro TKL", category: "Klaviatura", price: 480, image: "https://www.pcworld.com/wp-content/uploads/2025/06/DSC05885.jpg?quality=50&strip=all" },
    { id: 27, name: "Wooting 60HE+", category: "Klaviatura", price: 550, image: "https://i.ytimg.com/vi/MAJl103M9bI/maxresdefault.jpg" },
    { id: 28, name: "Sony WH-1000XM5", category: "Qulaqlıq", price: 720, image: "https://kontakt.az/media/catalog/product/cache/fbd42596869cc4deb59edfc1ed742a64/6/1/61bp0d2-0al._ac_sl1500__2_.png" },
    { id: 29, name: "HyperX Cloud Alpha Wireless", category: "Qulaqlıq", price: 380, image: "https://row.hyperx.com/cdn/shop/files/hyperx_cloud_alpha_wireless_1_main.jpg?v=1745914432" },
    { id: 30, name: "Lian Li O11 Dynamic EVO", category: "Case", price: 450, image: "https://lian-li.com/wp-content/uploads/2021/12/evo-600-000.jpg" }
];
let cart = [];
const container = document.getElementById('product-container');
const searchInput = document.getElementById('search-input');

// 1. Məhsulları Ekrana Çıxarmaq
function renderProducts(items) {
    container.innerHTML = items.map(product => `
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-xl transition duration-300 flex flex-col">
            <div class="relative h-56 overflow-hidden bg-gray-100 flex justify-center items-center">
                <img src="${product.image}" alt="${product.name}" class="object-cover w-full h-full">
                <span class="absolute top-3 right-3 bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-full">${product.category}</span>
            </div>
            <div class="p-5 flex-1 flex flex-col justify-between">
                <div>
                    <h3 class="text-lg font-bold text-gray-800 line-clamp-2">${product.name}</h3>
                    <p class="text-blue-600 font-black mt-2 text-2xl">${product.price} ₼</p>
                </div>
                <button onclick="addToCart(${product.id})" class="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-slate-900 transition duration-200 shadow-md">
                    Səbətə Əlavə Et
                </button>
            </div>
        </div>
    `).join('');
}

// 2. Axtarış Funksiyası
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(term));
    renderProducts(filtered);
});

// 3. Kateqoriya Filtri
function filterProducts(category) {
    if (category === 'All') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// 4. Səbətə Əlavə Etmək
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    
    // Qısa bildiriş effekti
    const badge = document.getElementById('cart-badge');
    badge.classList.add('animate-ping');
    setTimeout(() => badge.classList.remove('animate-ping'), 300);
}

// 5. Səbətdən Silmək
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

// 6. Səbət UI və Hesablamaların Yenilənməsi
function updateCartUI() {
    // Badge yeniləmə
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-badge').innerText = totalItems;

    // Səbət içi HTML
    const cartItemsDiv = document.getElementById('cart-items');
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="text-gray-500 text-center mt-10">Səbətiniz boşdur.</p>';
    } else {
        cartItemsDiv.innerHTML = cart.map(item => `
            <div class="flex justify-between items-center border-b pb-2">
                <div class="flex-1">
                    <h4 class="text-sm font-bold text-gray-800">${item.name}</h4>
                    <p class="text-sm text-gray-500">${item.quantity} x ${item.price} ₼</p>
                </div>
                <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 ml-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
            </div>
        `).join('');
    }

    updateCartTotals();
}

// 7. Məbləğ, Vergi və Çatdırılma Hesablanması
function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingZone = document.getElementById('shipping-zone').value;
    let taxAndShipping = 0;

    if (subtotal > 0) {
        if (shippingZone === 'AZ') taxAndShipping = 5; // Lokal çatdırılma
        if (shippingZone === 'CA-NL') taxAndShipping = subtotal * 0.15 + 85; // Məsələn: Kanada üçün HST (15%) + Karqo rüsumu
        if (shippingZone === 'US') taxAndShipping = 25;
    }

    const total = subtotal + taxAndShipping;

    document.getElementById('subtotal').innerText = subtotal.toFixed(2) + ' ₼';
    document.getElementById('tax').innerText = taxAndShipping.toFixed(2) + ' ₼';
    document.getElementById('total').innerText = total.toFixed(2) + ' ₼';
}

// 8. Səbət Panelini Açıb-Bağlamaq
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    const overlay = document.getElementById('overlay');
    
    if (modal.classList.contains('cart-closed')) {
        modal.classList.remove('cart-closed');
        modal.classList.add('cart-open');
        overlay.classList.remove('hidden');
    } else {
        modal.classList.add('cart-closed');
        modal.classList.remove('cart-open');
        overlay.classList.add('hidden');
    }
}

// Səhifə açılanda məhsulları yüklə
renderProducts(products);