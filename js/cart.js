function formatPrice(price) {
    return new Intl.NumberFormat('ar-SA').format(price);
}

document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
    updateCartBadge();
    loadRecommendedProducts();
});

function loadCartItems() {
    const cart = getCart();
    const cartContainer = document.getElementById('cartItemsContainer');
    const emptyMessage = document.getElementById('emptyCartMessage');
    const cartSection = cartContainer.closest('.row');
    
    if (cart.length === 0) {
        cartSection.style.display = 'none';
        emptyMessage.style.display = 'block';
        return;
    }
    
    cartSection.style.display = 'flex';
    emptyMessage.style.display = 'none';
    
    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item border-bottom p-4" data-id="${item.id}">
            <div class="row align-items-center ">
                <div class="col-md-2">
                    <img src="${item.image}" alt="${item.name}" 
                         class="img-fluid rounded-3" style="max-height: 80px;">
                </div>
                <div class="col-md-3">
                    <h5 class="fw-bold mb-1">${item.name}</h5>
                    <p class="text-muted mb-0">${item.description || 'وصف المنتج غير متوفر'}</p>
                </div>
                <div class="col-md-2">
                    <span class="fw-bold text-success">${formatPrice(item.price)} جنيه</span>
                </div>
                <div class="col-md-3 cart_P">
                    <div class="input-group input-group-sm">
                        <button class="btn btn-outline-secondary" type="button" style=" border-radius:5px;" 
                                onclick="updateQuantity(${item.id}, ${item.quantity - 1})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <input type="number" class="form-control text-center" 
                               value="${item.quantity}" min="1" max="99"
                               onchange="updateQuantity(${item.id}, this.value)">
                        <button class="btn btn-outline-secondary" type="button"  style=" border-radius:5px;" 
                                onclick="updateQuantity(${item.id}, ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                <div class="col-md-2 text-end">
                    <div class="d-flex flex-column align-items-end gap-2">
                        <span class="fw-bold">${formatPrice(item.price * item.quantity)} جنيه</span>
                        <button class="btn btn-outline-danger btn-sm" 
                                onclick="confirmRemoveFromCart(${item.id})">
                            <i class="fas fa-trash me-1"></i>
                            حذف
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

function updateQuantity(productId, newQuantity) {
    newQuantity = parseInt(newQuantity);
    
    if (newQuantity < 1) {
        confirmRemoveFromCart(productId);
        return;
    }
    
    if (newQuantity > 99) {
        Swal.fire({
            icon: 'warning',
            title: 'تحذير!',
            text: 'الحد الأقصى للكمية هو 99',
            confirmButtonText: 'موافق'
        });
        return;
    }
    
    const cart = getCart();
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex > -1) {
        cart[itemIndex].quantity = newQuantity;
        saveCart(cart);
        loadCartItems();
        
        
        const toast = Swal.mixin({
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 1500,
            timerProgressBar: true
        });
        
        toast.fire({
            icon: 'success',
            title: 'تم تحديث الكمية'
        });
    }
}

function confirmRemoveFromCart(productId) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    
    if (!item) return;
    
    Swal.fire({
        title: 'تأكيد الحذف',
        text: `هل أنت متأكد من حذف "${item.name}" من السلة؟`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'نعم، احذف',
        cancelButtonText: 'إلغاء',
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            removeFromCartById(productId);
        }
    });
}

function removeFromCartById(productId) {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== productId);
    saveCart(updatedCart);
    loadCartItems();
    
    Swal.fire({
        icon: 'success',
        title: 'تم الحذف!',
        text: 'تم حذف المنتج من السلة',
        confirmButtonText: 'موافق',
        timer: 2000
    });
}

function updateCartSummary() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 0; 
    const total = subtotal + shipping;
    
    document.getElementById('totalItems').textContent = totalItems;
    document.getElementById('subtotal').textContent = formatPrice(subtotal) + ' جنيه';
    document.getElementById('total').textContent = formatPrice(total) + ' جنيه';
    
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }
}

function proceedToCheckout() {
    const cart = getCart();
    
    if (cart.length === 0) {
        Swal.fire({
            icon: 'warning',
            title: 'السلة فارغة!',
            text: 'يرجى إضافة منتجات إلى السلة أولاً',
            confirmButtonText: 'موافق'
        });
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    Swal.fire({
        title: 'تأكيد الطلب',
        html: `
            <div class="text-start">
                <h5>ملخص الطلب:</h5>
                <ul class="list-unstyled">
                    ${cart.map(item => `
                        <li class="d-flex justify-content-between mb-2">
                            <span>${item.name} × ${item.quantity}</span>
                            <span>${formatPrice(item.price * item.quantity)} جنيه</span>
                        </li>
                    `).join('')}
                </ul>
                <hr>
                <div class="d-flex justify-content-between fw-bold">
                    <span>المجموع الكلي:</span>
                    <span>${formatPrice(total)} جنيه</span>
                </div>
            </div>
        `,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#28a745',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'تأكيد الطلب',
        cancelButtonText: 'إلغاء',
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            processOrder();
        }
    });
}

function processOrder() {
    
    Swal.fire({
        title: 'جاري معالجة الطلب...',
        html: 'يرجى الانتظار',
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });
    
    
    setTimeout(() => {
        
        localStorage.removeItem('cart');
        updateCartBadge();
        
        
        Swal.fire({
            icon: 'success',
            title: 'تم تأكيد الطلب!',
            html: `
                <div class="text-center">
                    <p>شكراً لك! تم تأكيد طلبك بنجاح.</p>
                    <p>رقم الطلب: <strong>#${generateOrderNumber()}</strong></p>
                    <p>سيتم التواصل معك قريباً لتأكيد التوصيل.</p>
                </div>
            `,
            confirmButtonText: 'موافق'
        }).then(() => {
           
            window.location.href = 'home.html';
        });
    }, 2000);
}

function generateOrderNumber() {
    return 'ORD' + Date.now().toString().slice(-6);
}

function clearCart() {
    Swal.fire({
        title: 'تأكيد المسح',
        text: 'هل أنت متأكد من مسح جميع المنتجات من السلة؟',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'نعم، امسح الكل',
        cancelButtonText: 'إلغاء',
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.removeItem('cart');
            updateCartBadge();
            loadCartItems();
            
            Swal.fire({
                icon: 'success',
                title: 'تم المسح!',
                text: 'تم مسح جميع المنتجات من السلة',
                confirmButtonText: 'موافق',
                timer: 2000
            });
        }
    });
}

function loadRecommendedProducts() {
    const cart = getCart();
    if (cart.length === 0) return;
    
    const allProducts = getProducts();
    const cartProductIds = cart.map(item => item.id);
    const recommended = allProducts
        .filter(product => !cartProductIds.includes(product.id))
        .slice(0, 4);
    
    if (recommended.length === 0) return;
    
    const recommendedSection = document.getElementById('recommendedSection');
    const recommendedContainer = document.getElementById('recommendedProducts');
    
    recommendedContainer.innerHTML = recommended.map(product => `
        <div class="col-lg-3 col-md-6 mb-4">
            <div class="card h-100 border-0 shadow-sm">
                <img src="${product.image}" class="card-img-top" alt="${product.name}" 
                     style="height: 200px; object-fit: cover;">
                <div class="card-body d-flex flex-column">
                    <h6 class="card-title">${product.name}</h6>
                    <p class="card-text text-muted small flex-grow-1">${product.description || ''}</p>
                    <div class="mt-auto">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="fw-bold text-success">${formatPrice(product.price)} جنيه</span>
                        </div>
                        <button class="btn btn-outline-primary btn-sm w-100" 
                                onclick="addToCartFromRecommended(${product.id})">
                            <i class="fas fa-cart-plus me-1"></i>
                            إضافة للسلة
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    recommendedSection.style.display = 'block';
}

function addToCartFromRecommended(productId) {
    const product = getProductById(productId);
    if (product) {
        addToCart(product);
        loadCartItems();
        loadRecommendedProducts();
    }
}

