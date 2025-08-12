
let products = [
    {
        id: 1,
        name: 'لابتوب Dell XPS 13',
        price: 30000,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop',
        description: 'لابتوب عالي الأداء مثالي للعمل والدراسة'
    },
    {
        id: 2,
        name: 'هاتف iPhone 15',
        price: 82000,
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop',
        description: 'أحدث هاتف ذكي من آبل بمواصفات متقدمة'
    },
    {
        id: 3,
        name: 'سماعات AirPods Pro',
        price: 10500,
        image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=300&fit=crop',
        description: 'سماعات لاسلكية بتقنية إلغاء الضوضاء'
    },
    {
        id: 4,
        name: 'ساعة Apple Watch',
        price: 20000,
        image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=300&fit=crop',
        description: 'ساعة ذكية متطورة لتتبع الصحة واللياقة'
    },
    {
        id: 5,
        name: 'تابلت iPad Air',
        price: 25000,
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop',
        description: 'تابلت قوي ومرن للعمل والترفيه'
    },
    {
        id: 6,
        name: 'كاميرا Canon EOS',
        price: 26000,
        image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop',
        description: 'كاميرا احترافية للتصوير الفوتوغرافي'
    },
    {
        id: 7,
        name: 'سماعات Sony WH-1000XM4',
        price: 9500,
        image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=300&fit=crop',
        description: 'سماعات عالية الجودة مع إلغاء الضوضاء'
    },
    {
        id: 8,
        name: 'ماوس Logitech MX Master',
        price: 800,
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop',
        description: 'ماوس لاسلكي عالي الدقة للمحترفين'
    }
];


function getProducts() {
    const storedProducts = localStorage.getItem('products');
    if (storedProducts) {
        products = JSON.parse(storedProducts);
    }
    return products;
}


function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}


function addProduct(product) {
    const newId = Math.max(...products.map(p => p.id), 0) + 1;
    const newProduct = {
        ...product,
        id: newId
    };
    products.push(newProduct);
    saveProducts();
    return newProduct;
}


function removeProduct(productId) {
    const index = products.findIndex(p => p.id === productId);
    if (index > -1) {
        const removedProduct = products.splice(index, 1)[0];
        saveProducts();
        return removedProduct;
    }
    return null;
}


function getProductById(productId) {
    return products.find(p => p.id === productId);
}


if (!localStorage.getItem('products')) {
    saveProducts();
}

