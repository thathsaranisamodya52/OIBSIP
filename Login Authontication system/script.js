// SHA-256 Password Hashing Function (No plain text passwords stored)
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Check if currently on dashboard.html
if (window.location.pathname.includes('dashboard.html')) {
    const currentUser = localStorage.getItem('oibsip_logged_in_user');
    
    // Redirect to login page if accessed directly without a session
    if (!currentUser) {
        window.location.href = 'index.html';
    } else {
        document.getElementById('user-display').textContent = currentUser;
    }

    // Logout functionality
    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('oibsip_logged_in_user');
        window.location.href = 'index.html';
    });
}

// Logic for index.html (Login & Register)
if (document.getElementById('login-form')) {
    const loginTab = document.getElementById('login-tab');
    const registerTab = document.getElementById('register-tab');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    // Switch Tabs
    loginTab.addEventListener('click', () => {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
    });

    registerTab.addEventListener('click', () => {
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
    });

    // Handle Registration
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('reg-email').value.trim();
        const password = document.getElementById('reg-password').value;
        const regMessage = document.getElementById('reg-message');

        // Empty check
        if (!email || !password) {
            regMessage.className = 'message error';
            regMessage.textContent = 'Please fill in all fields.';
            return;
        }

        // Password validation: min 8 chars, at least 1 number
        const hasNumber = /\d/.test(password);
        if (password.length < 8 || !hasNumber) {
            regMessage.className = 'message error';
            regMessage.textContent = 'Password must be at least 8 characters and include 1 number.';
            return;
        }

        const users = JSON.parse(localStorage.getItem('oibsip_users')) || [];

        // Duplicate check
        const userExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
        if (userExists) {
            regMessage.className = 'message error';
            regMessage.textContent = 'Username or email already exists!';
            return;
        }

        // Hash password and save user
        const hashedPassword = await hashPassword(password);
        users.push({ email, password: hashedPassword });
        localStorage.setItem('oibsip_users', JSON.stringify(users));

        regMessage.className = 'message success';
        regMessage.textContent = 'Registration successful! You can now log in.';
        registerForm.reset();
    });

    // Handle Login
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;
        const loginError = document.getElementById('login-error');

        if (!email || !password) {
            loginError.textContent = 'Please enter both username/email and password.';
            return;
        }

        const users = JSON.parse(localStorage.getItem('oibsip_users')) || [];
        const hashedPassword = await hashPassword(password);

        const validUser = users.find(
            u => u.email.toLowerCase() === email.toLowerCase() && u.password === hashedPassword
        );

        // Generic error message (does not reveal which field is wrong)
        if (!validUser) {
            loginError.textContent = 'Invalid username/email or password.';
            return;
        }

        // Save session and redirect to protected dashboard
        localStorage.setItem('oibsip_logged_in_user', validUser.email);
        window.location.href = 'dashboard.html';
    });
}
