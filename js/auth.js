class Auth {
    constructor() {
        this.validCredentials = {
            email: 'abdulrahman@gmail.com',
            password: 'qw2rhe93739'
        };
        this.init();
    }

    init() {
       
        if (this.isLoggedIn() && window.location.pathname.includes('index.html')) {
            window.location.href = 'pages/home.html';
        }

        
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        
        this.protectPage();
    }

    handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        
        
        if (!email || !password) {
            Swal.fire({
                icon: 'error',
                title: 'خطأ!',
                text: 'يرجى ملء جميع الحقول',
                confirmButtonText: 'موافق'
            });
            return;
        }

        
        if (!this.isValidEmail(email)) {
            Swal.fire({
                icon: 'error',
                title: 'خطأ!',
                text: 'يرجى إدخال بريد إلكتروني صحيح',
                confirmButtonText: 'موافق'
            });
            return;
        }

        
        if (email === this.validCredentials.email && password === this.validCredentials.password) {
            
            this.setLoggedIn(true);
            
            Swal.fire({
                icon: 'success',
                title: 'مرحباً!',
                text: 'تم تسجيل الدخول بنجاح',
                confirmButtonText: 'متابعة',
                timer: 2000
            }).then(() => {
                window.location.href = 'pages/home.html';
            });
        } else {
            
            Swal.fire({
                icon: 'error',
                title: 'خطأ في تسجيل الدخول!',
                text: 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
                confirmButtonText: 'موافق'
            });
        }
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    setLoggedIn(status) {
        localStorage.setItem('isLoggedIn', status.toString());
        if (status) {
            localStorage.setItem('loginTime', new Date().getTime().toString());
        } else {
            localStorage.removeItem('loginTime');
        }
    }

    isLoggedIn() {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const loginTime = localStorage.getItem('loginTime');
        
        
        if (isLoggedIn && loginTime) {
            const currentTime = new Date().getTime();
            const timeDiff = currentTime - parseInt(loginTime);
            const hoursDiff = timeDiff / (1000 * 60 * 60);
            
            if (hoursDiff > 24) {
                this.logout();
                return false;
            }
            return true;
        }
        return false;
    }

    logout() {
        this.setLoggedIn(false);
        localStorage.removeItem('cart');
        
        Swal.fire({
            icon: 'info',
            title: 'تم تسجيل الخروج',
            text: 'شكراً لزيارتك!',
            confirmButtonText: 'موافق',
            timer: 2000
        }).then(() => {
            window.location.href = '../index.html';
        });
    }

    protectPage() {
        
        const protectedPages = ['home.html', 'products.html', 'add-product.html', 'about.html', 'cart.html'];
        const currentPage = window.location.pathname.split('/').pop();
        
        if (protectedPages.includes(currentPage) && !this.isLoggedIn()) {
            Swal.fire({
                icon: 'warning',
                title: 'غير مصرح!',
                text: 'يجب تسجيل الدخول أولاً',
                confirmButtonText: 'تسجيل الدخول'
            }).then(() => {
                window.location.href = '../index.html';
            });
        }
    }
}


document.addEventListener('DOMContentLoaded', () => {
    window.auth = new Auth();
});


function logoutUser() {
    if (window.auth) {
        window.auth.logout();
    }
}

