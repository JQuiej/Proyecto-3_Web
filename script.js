document.addEventListener('DOMContentLoaded', () => {

    // --- BASE DE DATOS DE PRODUCTOS ---
    const menu = {
        pizzas: {
            name: "Pizzas",
            image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=1935&auto=format&fit=crop",
            products: [
                { id: 1, name: 'Pizza Clásica de Pepperoni', price: 85.00, image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=2076&auto=format&fit=crop' },
                { id: 2, name: 'Pizza Margarita', price: 75.00, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=2069&auto=format&fit=crop' },
                { id: 3, name: 'Pizza 4 Quesos', price: 90.00, image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=1928&auto=format&fit=crop' },
                { id: 4, name: 'Pizza Hawaiana', price: 85.00, image: 'https://images.pizzahut.es/Products/Original/ph_hawaiana_detail-1717.jpg' }
            ]
        },
        bebidas: {
            name: "Bebidas",
            image: "https://www.aguaparatuvida.com.ar/img/novedades/106.jpg",
            products: [
                { id: 5, name: 'Coca-Cola (Lata)', price: 15.00, image: 'https://m.media-amazon.com/images/I/51yA+smxd4L._UF1000,1000_QL80_.jpg' },
                { id: 6, name: 'Limonada Natural', price: 20.00, image: 'https://d36fw6y2wq3bat.cloudfront.net/recipes/limonada-refrescante/900/limonada-refrescante_version_1652876871.jpg' },
                { id: 7, name: 'Botella de Agua', price: 10.00, image: 'https://elfornet.com/media/catalog/product/cache/728587fcd73f36684dd4a1c3c4b36cfb/a/g/agua_sin_gas_01.jpg' }
            ]
        },
        postres: {
            name: "Postres",
            image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=1980&auto=format=fit=crop",
            products: [
                { id: 8, name: 'Pastel de Chocolate', price: 35.00, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1987&auto=format=fit=crop' },
                { id: 9, name: 'Cheesecake de Fresa', price: 40.00, image: 'https://www.splenda.com/wp-content/themes/bistrotheme/assets/recipe-images/strawberry-topped-cheesecake.jpg' }
            ]
        }
    };
    const CURRENCY = 'Q';

    // --- SELECTORES DEL DOM ---
    const cartBtn = document.getElementById('cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const backToCategoriesBtn = document.getElementById('back-to-categories-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const cartCounterEl = document.getElementById('cart-counter');
    const categorySection = document.getElementById('category-section');
    const productSection = document.getElementById('product-section');
    const categoryGrid = document.getElementById('category-grid');
    const productGrid = document.getElementById('product-grid');
    const productCategoryTitle = document.getElementById('product-category-title');
    
    // --- ESTADO DE LA APLICACIÓN ---
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // --- FUNCIONES ---
    const saveCart = () => localStorage.setItem('cart', JSON.stringify(cart));
    const toggleCart = () => {
        cartSidebar.classList.toggle('is-active');
        overlay.classList.toggle('is-active');
    };

    const renderCart = () => {
        cartItemsContainer.innerHTML = '';
        let totalPrice = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Tu carrito está vacío.</p>';
        } else {
            cart.forEach((item, index) => {
                const cartItem = document.createElement('div');
                cartItem.classList.add('cart-item');
                cartItem.innerHTML = `
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p>${CURRENCY}${item.price.toFixed(2)}</p>
                    </div>
                    <button class="remove-item-btn" data-index="${index}">&times;</button>
                `;
                cartItemsContainer.appendChild(cartItem);
                totalPrice += item.price;
            });
        }
        
        cartTotalPriceEl.textContent = `${CURRENCY}${totalPrice.toFixed(2)}`;
        cartCounterEl.textContent = cart.length;
        cartCounterEl.style.display = cart.length > 0 ? 'flex' : 'none';
    };

    const addToCart = (productId) => {
        let productToAdd;
        for (const category in menu) {
            const foundProduct = menu[category].products.find(p => p.id === productId);
            if (foundProduct) {
                productToAdd = foundProduct;
                break;
            }
        }

        if (productToAdd) {
            cart.push({ ...productToAdd });
            saveCart();
            renderCart();
        }
    };
    
    const removeFromCart = (index) => {
        cart.splice(index, 1);
        saveCart();
        renderCart();
    };

    const renderProducts = (categoryKey) => {
        const category = menu[categoryKey];
        productCategoryTitle.textContent = category.name;
        productGrid.innerHTML = '';
        
        category.products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="price">${CURRENCY}${product.price.toFixed(2)}</p>
                    <button class="add-to-cart-btn" data-id="${product.id}">Agregar</button>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    };

    const showProducts = (categoryKey) => {
        renderProducts(categoryKey);
        categorySection.classList.add('hidden');
        productSection.classList.remove('hidden');
    };

    const showCategories = () => {
        productSection.classList.add('hidden');
        categorySection.classList.remove('hidden');
    };

    const renderCategories = () => {
        categoryGrid.innerHTML = '';
        for (const key in menu) {
            const category = menu[key];
            const categoryCard = document.createElement('div');
            categoryCard.classList.add('category-card');
            categoryCard.dataset.category = key;
            categoryCard.innerHTML = `
                <img src="${category.image}" alt="${category.name}">
                <div class="card-title">${category.name}</div>
            `;
            categoryGrid.appendChild(categoryCard);
        }
    };

    // --- EVENT LISTENERS ---
    cartBtn.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', toggleCart);
    overlay.addEventListener('click', toggleCart);
    backToCategoriesBtn.addEventListener('click', showCategories);

    categoryGrid.addEventListener('click', (event) => {
        const categoryCard = event.target.closest('.category-card');
        if (categoryCard) {
            const categoryKey = categoryCard.dataset.category;
            showProducts(categoryKey);
        }
    });

    productGrid.addEventListener('click', (event) => {
        if (event.target.classList.contains('add-to-cart-btn')) {
            const productId = parseInt(event.target.dataset.id, 10);
            addToCart(productId);
        }
    });

    cartItemsContainer.addEventListener('click', (event) => {
        if (event.target.classList.contains('remove-item-btn')) {
            const index = parseInt(event.target.dataset.index, 10);
            removeFromCart(index);
        }
    });

    // --- INICIALIZACIÓN ---
    renderCategories();
    renderCart();
});