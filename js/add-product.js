document.addEventListener('DOMContentLoaded', function() {
    updateCartBadge();
    initializeForm();
});

function initializeForm() {
    const form = document.getElementById('addProductForm');
    const imageInput = document.getElementById('productImage');
    
    
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
    
    
    if (imageInput) {
        imageInput.addEventListener('input', previewImage);
        imageInput.addEventListener('blur', previewImage);
    }
    
    
    addRealTimeValidation();
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    
    const formData = getFormData();
    
    
    if (!validateForm(formData)) {
        return;
    }
    
    
    showLoadingState(true);
    
    
    setTimeout(() => {
        try {
            
            const newProduct = addProduct(formData);
            
            
            Swal.fire({
                icon: 'success',
                title: 'تم بنجاح!',
                text: `تم إضافة "${newProduct.name}" إلى المتجر`,
                confirmButtonText: 'عرض المنتجات',
                showCancelButton: true,
                cancelButtonText: 'إضافة منتج آخر'
            }).then((result) => {
                if (result.isConfirmed) {
                    
                    window.location.href = 'products.html';
                } else {
                    
                    resetForm();
                }
            });
            
        } catch (error) {
            
            Swal.fire({
                icon: 'error',
                title: 'خطأ!',
                text: 'حدث خطأ أثناء إضافة المنتج. يرجى المحاولة مرة أخرى.',
                confirmButtonText: 'موافق'
            });
        } finally {
            showLoadingState(false);
        }
    }, 1000);
}

function getFormData() {
    return {
        name: document.getElementById('productName').value.trim(),
        price: parseFloat(document.getElementById('productPrice').value),
        image: document.getElementById('productImage').value.trim(),
        description: document.getElementById('productDescription').value.trim()
    };
}

function validateForm(data) {
    let isValid = true;
    const form = document.getElementById('addProductForm');
    
    
    form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
    form.querySelectorAll('.is-valid').forEach(el => el.classList.remove('is-valid'));
    
    
    if (!data.name || data.name.length < 2) {
        setFieldInvalid('productName', 'يجب أن يكون اسم المنتج أكثر من حرفين');
        isValid = false;
    } else {
        setFieldValid('productName');
    }
    
    
    if (!data.price || data.price <= 0) {
        setFieldInvalid('productPrice', 'يجب أن يكون السعر أكبر من صفر');
        isValid = false;
    } else {
        setFieldValid('productPrice');
    }
    
    
    if (!data.image || !isValidUrl(data.image)) {
        setFieldInvalid('productImage', 'يرجى إدخال رابط صورة صحيح');
        isValid = false;
    } else {
        setFieldValid('productImage');
    }
    
    
    const existingProducts = getProducts();
    if (existingProducts.some(p => p.name.toLowerCase() === data.name.toLowerCase())) {
        setFieldInvalid('productName', 'يوجد منتج بهذا الاسم بالفعل');
        isValid = false;
    }
    
    return isValid;
}

function setFieldInvalid(fieldId, message) {
    const field = document.getElementById(fieldId);
    const feedback = field.nextElementSibling;
    
    field.classList.add('is-invalid');
    field.classList.remove('is-valid');
    
    if (feedback && feedback.classList.contains('invalid-feedback')) {
        feedback.textContent = message;
    }
}

function setFieldValid(fieldId) {
    const field = document.getElementById(fieldId);
    field.classList.add('is-valid');
    field.classList.remove('is-invalid');
}

function isValidUrl(string) {
    try {
        const url = new URL(string);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (_) {
        return false;
    }
}

function previewImage() {
    const imageUrl = document.getElementById('productImage').value.trim();
    const previewContainer = document.getElementById('imagePreviewContainer');
    const previewImg = document.getElementById('imagePreview');
    
    if (imageUrl && isValidUrl(imageUrl)) {
        previewImg.src = imageUrl;
        previewImg.onload = function() {
            previewContainer.style.display = 'block';
            previewContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        };
        previewImg.onerror = function() {
            previewContainer.style.display = 'none';
        };
    } else {
        previewContainer.style.display = 'none';
    }
}

function useImage(imageUrl) {
    document.getElementById('productImage').value = imageUrl;
    previewImage();
    
    
    document.getElementById('addProductForm').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
    });
    
    
    setTimeout(() => {
        document.getElementById('productName').focus();
    }, 500);
}

function resetForm() {
    const form = document.getElementById('addProductForm');
    const previewContainer = document.getElementById('imagePreviewContainer');
    
    
    form.reset();
    
    
    previewContainer.style.display = 'none';
    
    
    form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
    form.querySelectorAll('.is-valid').forEach(el => el.classList.remove('is-valid'));
    
    
    document.getElementById('productName').focus();
    
    
    Swal.fire({
        icon: 'info',
        title: 'تم إعادة التعيين',
        text: 'تم مسح جميع البيانات',
        confirmButtonText: 'موافق',
        timer: 1500
    });
}

function showLoadingState(loading) {
    const submitBtn = document.getElementById('submitBtn');
    const form = document.getElementById('addProductForm');
    
    if (loading) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="loading me-2"></span>جاري الإضافة...';
        form.style.opacity = '0.7';
    } else {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-plus me-2"></i>إضافة المنتج';
        form.style.opacity = '1';
    }
}

function addRealTimeValidation() {
    const nameField = document.getElementById('productName');
    const priceField = document.getElementById('productPrice');
    const imageField = document.getElementById('productImage');
    
    
    nameField.addEventListener('input', function() {
        const value = this.value.trim();
        if (value.length >= 2) {
            setFieldValid('productName');
        } else if (value.length > 0) {
            setFieldInvalid('productName', 'يجب أن يكون اسم المنتج أكثر من حرفين');
        }
    });
    
    
    priceField.addEventListener('input', function() {
        const value = parseFloat(this.value);
        if (value > 0) {
            setFieldValid('productPrice');
        } else if (this.value !== '') {
            setFieldInvalid('productPrice', 'يجب أن يكون السعر أكبر من صفر');
        }
    });
    
    
    imageField.addEventListener('input', function() {
        const value = this.value.trim();
        if (value && isValidUrl(value)) {
            setFieldValid('productImage');
        } else if (value !== '') {
            setFieldInvalid('productImage', 'يرجى إدخال رابط صورة صحيح');
        }
    });
}

