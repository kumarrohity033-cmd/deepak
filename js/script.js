document.addEventListener('DOMContentLoaded', async () => {
    // Check if we are on the products page
    if (document.getElementById('product-grid')) {
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category') || 'men'; // Default to 'men'

        const categoryTitle = document.getElementById('category-title');
        const productGrid = document.getElementById('product-grid');

        // Set the category title
        categoryTitle.textContent = category.charAt(0).toUpperCase() + category.slice(1) + "'s Wear";
        if (category === 'festive') {
            categoryTitle.textContent = 'Festive Offers';
        }

        // Load products for the selected category
        const response = await fetch('/api/products');
        const products = await response.json();
        const categoryProducts = products[category];

        if (categoryProducts) {
            categoryProducts.forEach(product => {
                const productItem = document.createElement('div');
                productItem.className = 'product-item';
                productItem.innerHTML = `
                    <img src="${product.img}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p class="price">${product.price}</p>
                    <p>Sizes: ${product.sizes.join(', ')}</p>
                `;
                productGrid.appendChild(productItem);
            });
        }
    }

    // Contact form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
});
