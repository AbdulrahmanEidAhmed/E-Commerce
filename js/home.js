document.addEventListener('DOMContentLoaded', function() {
    
    const swiper = new Swiper('.heroSwiper', {
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 1000,
    });

    
    updateCartBadge();

    
    const elements = document.querySelectorAll('.card, .hero-slide');
    elements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.1}s`;
        element.classList.add('fade-in');
    });
});


function updateCartBadge() {
    const cart = getCart();
    const badge = document.getElementById('cartBadge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
}

function addToCart(product) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart(cart);
    
    Swal.fire({
        icon: 'success',
        title: 'تمت الإضافة!',
        text: `تم إضافة ${product.name} إلى السلة`,
        confirmButtonText: 'موافق',
        timer: 2000
    });
}


function showWelcomeMessage() {
    const hasVisited = localStorage.getItem('hasVisited');
    if (!hasVisited) {
        setTimeout(() => {
            Swal.fire({
                icon: 'info',
                title: 'مرحباً بك!',
                text: 'أهلاً وسهلاً بك في متجرنا الإلكتروني',
                confirmButtonText: 'شكراً',
                timer: 3000
            });
            localStorage.setItem('hasVisited', 'true');
        }, 1000);
    }
}


showWelcomeMessage();

