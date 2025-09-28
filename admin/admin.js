document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const addProductForm = document.getElementById('add-product-form');
    const productListContainer = document.getElementById('product-list-container');
    const logoutBtn = document.getElementById('logout-btn');

    // Check if user is logged in
    if (sessionStorage.getItem('loggedIn')) {
        if (window.location.pathname.endsWith('login.html')) {
            window.location.href = 'dashboard.html';
        }
    } else {
        if (window.location.pathname.endsWith('dashboard.html')) {
            window.location.href = 'login.html';
        }
    }

    // Handle login
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = e.target.username.value;
            const password = e.target.password.value;

            const response = await fetch('/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            const result = await response.json();
            if (result.success) {
                sessionStorage.setItem('loggedIn', true);
                window.location.href = 'dashboard.html';
            } else {
                alert('Invalid credentials');
            }
        });
    }

    // Handle logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            sessionStorage.removeItem('loggedIn');
            window.location.href = 'login.html';
        });
    }

    // Load products on dashboard
    if (productListContainer) {
        loadProducts();
    }

    // Handle add product
    if (addProductForm) {
        addProductForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const product = {
                name: e.target['product-name'].value,
                price: e.target.price.value,
                img: e.target.image.value,
                sizes: e.target.sizes.value.split(',').map(s => s.trim())
            };
            const category = e.target.category.value;

            const response = await fetch('/api/products/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ category, product })
            });

            const result = await response.json();
            if (result.success) {
                loadProducts();
                addProductForm.reset();
            } else {
                alert('Error adding product');
            }
        });
    }

    async function loadProducts() {
        const response = await fetch('/api/products');
        const products = await response.json();
        productListContainer.innerHTML = '';
        for (const category in products) {
            products[category].forEach(product => {
                const productItem = document.createElement('div');
                productItem.className = 'product-item';
                productItem.innerHTML = `
                    <h3>${product.name}</h3>
                    <p>Category: ${category}</p>
                    <p>Price: ${product.price}</p>
                    <button class="btn remove-btn" data-category="${category}" data-name="${product.name}">Remove</button>
                `;
                productListContainer.appendChild(productItem);
            });
        }
    }

    // Handle remove product
    if (productListContainer) {
        productListContainer.addEventListener('click', async (e) => {
            if (e.target.classList.contains('remove-btn')) {
                const category = e.target.dataset.category;
                const productName = e.target.dataset.name;

                const response = await fetch('/api/products/remove', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ category, productName })
                });

                const result = await response.json();
                if (result.success) {
                    loadProducts();
                } else {
                    alert('Error removing product');
                }
            }
        });
    }
});
