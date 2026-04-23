/**
 * Authentication Manager
 * Handles user sessions, login/logout logic and role-based access control.
 */

const authManager = {
    _user: null,
    _isAdmin: false,

    /**
     * Initialize auth state from storage
     */
    init() {
        const remembered = localStorage.getItem('rememberedUser') === 'true';
        const sessionActive = sessionStorage.getItem('sessionActive') === 'true';
        const isAdmin = (localStorage.getItem('isAdmin') === 'true') || (sessionStorage.getItem('isAdmin') === 'true');
        
        if (remembered || sessionActive) {
            this._user = { username: 'kullanici' }; 
            this._isAdmin = isAdmin;
            
            // Auto-login on index.html
            const isLoginPage = window.location.pathname.endsWith('index.html') || 
                               window.location.pathname === '/' || 
                               window.location.pathname === '';
                               
            if (isLoginPage) {
                // Wait for DOM to be ready
                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', () => this.showMainApp());
                } else {
                    this.showMainApp();
                }
            }
        }
    },

    /**
     * Login user
     */
    async login(username, password, rememberMe) {
        let success = false;
        let role = 'user';

        if (username === 'admin' && password === 'admin123') {
            success = true;
            role = 'admin';
        } else if (username === 'kullanici' && password === 'sifre123') {
            success = true;
            role = 'user';
        }

        if (success) {
            this._user = { username };
            this._isAdmin = (role === 'admin');

            if (rememberMe) {
                localStorage.setItem('rememberedUser', 'true');
                localStorage.setItem('isAdmin', this._isAdmin ? 'true' : 'false');
            } else {
                sessionStorage.setItem('sessionActive', 'true');
                sessionStorage.setItem('isAdmin', this._isAdmin ? 'true' : 'false');
            }

            return { success: true, role };
        } else {
            throw new Error('Hatalı kullanıcı adı veya şifre');
        }
    },

    /**
     * Logout user
     */
    async logout() {
        this._user = null;
        this._isAdmin = false;
        localStorage.removeItem('rememberedUser');
        localStorage.removeItem('isAdmin');
        sessionStorage.removeItem('sessionActive');
        sessionStorage.removeItem('isAdmin');
        
        if (window.location.pathname.includes('admin.html')) {
            window.location.href = 'index.html';
        } else {
            const loginScreen = document.getElementById('login-screen');
            const mainApp = document.getElementById('main-app');
            const fabBtn = document.getElementById('fab-btn');
            
            if (loginScreen) loginScreen.style.display = 'flex';
            if (mainApp) mainApp.style.display = 'none';
            if (fabBtn) fabBtn.style.display = 'none';
            
            const adminLink = document.getElementById('admin-link');
            if (adminLink) adminLink.style.display = 'none';
            
            const loginForm = document.getElementById('login-form');
            if (loginForm) loginForm.reset();
        }
    },

    isAuthenticated() {
        return localStorage.getItem('rememberedUser') === 'true' || 
               sessionStorage.getItem('sessionActive') === 'true';
    },

    isAdminUser() {
        return localStorage.getItem('isAdmin') === 'true' || 
               sessionStorage.getItem('isAdmin') === 'true';
    },

    showMainApp() {
        const loginScreen = document.getElementById('login-screen');
        const mainApp = document.getElementById('main-app');
        const fabBtn = document.getElementById('fab-btn');
        const adminLink = document.getElementById('admin-link');

        if (loginScreen) loginScreen.style.display = 'none';
        if (mainApp) mainApp.style.display = 'block';
        if (fabBtn) fabBtn.style.display = 'flex';
        
        if (adminLink) {
            adminLink.style.display = this.isAdminUser() ? 'inline-block' : 'none';
        }

        // Trigger data load
        if (typeof window.loadArizalar === 'function') {
            window.loadArizalar();
        }
    }
};

// Initialize on load
authManager.init();
