let currentProducts = [];
let filteredProducts = [];

document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartBadge();
    
    
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(searchProducts, 300));
    }
});


function loadProducts() {
    const loadingSpinner = document.getElementById('loadingSpinner');
    const productsContainer = document.getElementById('productsContainer');
    
   
    if (loadingSpinner) loadingSpinner.style.display = 'block';
    
    
    setTimeout(() => {
        currentProducts = getProducts();
        filteredProducts = [...currentProducts];
        displayProducts(filteredProducts);
        
        
        if (loadingSpinner) loadingSpinner.style.display = 'none';
    }, 500);
}


function displayProducts(products) {
    const container = document.getElementById('productsContainer');
    const noProductsMessage = document.getElementById('noProductsMessage');
    
    if (!container) return;
    
    if (products.length === 0) {
        container.innerHTML = '';
        if (noProductsMessage) noProductsMessage.style.display = 'block';
        return;
    }
    
    if (noProductsMessage) noProductsMessage.style.display = 'none';
    
    container.innerHTML = products.map(product => `
        <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div class="card product-card h-100 shadow-sm">
                <div class="position-relative overflow-hidden">
                    <img src="${product.image}" class="card-img-top product-image" alt="${product.name}">
                    <div class="position-absolute top-0 end-0 p-2">
                        <button class="btn btn-outline-danger btn-sm rounded-circle" 
                                onclick="confirmRemoveProduct(${product.id})"
                                title="حذف المنتج">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title fw-bold">${product.name}</h5>
                    <p class="card-text text-muted flex-grow-1">${product.description || 'وصف المنتج غير متوفر'}</p>
                    <div class="mt-auto">
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <span class="product-price">${formatPrice(product.price)} جنيه</span>
                        </div>
                        <div class="d-grid gap-2">
                            <button class="btn btn-outline-success" onclick="addToCartFromProducts(${product.id})">
                                <i class="fas fa-cart-plus me-2"></i>
                                إضافة للسلة
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    
    const cards = container.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
    });
}


function formatPrice(price) {
    return new Intl.NumberFormat('ar-SA').format(price);
}


function addToCartFromProducts(productId) {
    const product = getProductById(productId);
    if (product) {
        addToCart(product);
    }
}


function confirmRemoveProduct(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    Swal.fire({
        title: 'تأكيد الحذف',
        text: `هل أنت متأكد من حذف "${product.name}"؟`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'نعم، احذف',
        cancelButtonText: 'إلغاء',
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            removeProductFromList(productId);
        }
    });
}


function removeProductFromList(productId) {
    const removedProduct = removeProduct(productId);
    
    if (removedProduct) {
        
        currentProducts = getProducts();
        filteredProducts = filteredProducts.filter(p => p.id !== productId);
        
        
        displayProducts(filteredProducts);
        
        
        Swal.fire({
            icon: 'success',
            title: 'تم الحذف!',
            text: `تم حذف "${removedProduct.name}" بنجاح`,
            confirmButtonText: 'موافق',
            timer: 2000
        });
        
        
        removeFromCart(productId);
    }
}


function removeFromCart(productId) {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== productId);
    saveCart(updatedCart);
}


function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredProducts = [...currentProducts];
    } else {
        filteredProducts = currentProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            (product.description && product.description.toLowerCase().includes(searchTerm))
        );
    }
    
    displayProducts(filteredProducts);
}


function sortProducts() {
    const sortValue = document.getElementById('sortSelect').value;
    
    switch (sortValue) {
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
            break;
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        default:
            filteredProducts = [...currentProducts];
            break;
    }
    
    displayProducts(filteredProducts);
}


function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}


function refreshProducts() {
    loadProducts();
}

