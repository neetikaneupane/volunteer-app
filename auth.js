// User Type Selection for Sign Up
const userTypeCards = document.querySelectorAll('.user-type-card');
const userTypeInputs = document.querySelectorAll('input[name="userType"]');

userTypeCards.forEach(card => {
    card.addEventListener('click', function() {
        // Remove selected class from all cards
        userTypeCards.forEach(c => c.classList.remove('selected'));
        
        // Add selected class to clicked card
        this.classList.add('selected');
        
        // Check the radio input
        const input = this.querySelector('input[type="radio"]');
        if (input) {
            input.checked = true;
        }
    });
});

// Auto-select card when radio button is changed
userTypeInputs.forEach(input => {
    input.addEventListener('change', function() {
        userTypeCards.forEach(card => {
            card.classList.remove('selected');
            if (card.querySelector(`input[value="${this.value}"]`)) {
                card.classList.add('selected');
            }
        });
    });
});

// Sign In Form Handler
const signinForm = document.getElementById('signinForm');
if (signinForm) {
    signinForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('.btn-submit');
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Validation
        if (!email || !password) {
            showError('Please fill in all fields');
            return;
        }
        
        if (!isValidEmail(email)) {
            showError('Please enter a valid email address');
            return;
        }
        
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            
            // Store user data (in a real app, this would come from the server)
            const userData = {
                email: email,
                loggedIn: true,
                timestamp: new Date().toISOString()
            };
            
            // Save to session storage (not localStorage as per instructions)
            sessionStorage.setItem('user', JSON.stringify(userData));
            
            // Show success message
            showSuccess('Login successful! Redirecting...');
            
            // Redirect to home page
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }, 1500);
    });
}

// Sign Up Form Handler
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('.btn-submit');
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const userType = document.querySelector('input[name="userType"]:checked');
        
        // Validation
        if (!fullName || !email || !password || !userType) {
            showError('Please fill in all fields');
            return;
        }
        
        if (!isValidEmail(email)) {
            showError('Please enter a valid email address');
            return;
        }
        
        if (password.length < 6) {
            showError('Password must be at least 6 characters long');
            return;
        }
        
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            
            // Store user data (in a real app, this would come from the server)
            const userData = {
                fullName: fullName,
                email: email,
                userType: userType.value,
                loggedIn: true,
                timestamp: new Date().toISOString()
            };
            
            // Save to session storage
            sessionStorage.setItem('user', JSON.stringify(userData));
            
            // Show success message
            showSuccess('Account created successfully! Redirecting...');
            
            // Redirect to home page
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }, 1500);
    });
}

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show Error Message
function showError(message) {
    // Remove existing messages
    removeMessages();
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.cssText = `
        background: #f8d7da;
        color: #721c24;
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1rem;
        border: 1px solid #f5c6cb;
    `;
    errorDiv.textContent = message;
    
    const form = document.querySelector('.auth-form');
    form.insertBefore(errorDiv, form.firstChild);
    
    // Remove after 5 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

// Show Success Message
function showSuccess(message) {
    // Remove existing messages
    removeMessages();
    
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    
    const form = document.querySelector('.auth-form');
    form.insertBefore(successDiv, form.firstChild);
}

// Remove existing messages
function removeMessages() {
    const existingMessages = document.querySelectorAll('.error-message, .success-message');
    existingMessages.forEach(msg => msg.remove());
}

// Input Focus Effects
const inputs = document.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
        
        // Validate on blur
        if (this.value && this.type === 'email' && !isValidEmail(this.value)) {
            this.parentElement.classList.add('error');
        } else {
            this.parentElement.classList.remove('error');
        }
    });
    
    input.addEventListener('input', function() {
        this.parentElement.classList.remove('error');
    });
});

// Check if user is already logged in
function checkAuthStatus() {
    const user = sessionStorage.getItem('user');
    if (user) {
        const userData = JSON.parse(user);
        console.log('User is logged in:', userData.email);
    }
}

checkAuthStatus();

// Password visibility toggle (optional enhancement)
function createPasswordToggle() {
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    
    passwordInputs.forEach(input => {
        const wrapper = input.parentElement;
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'password-toggle';
        toggleBtn.innerHTML = '👁️';
        toggleBtn.style.cssText = `
            position: absolute;
            right: 10px;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: none;
            cursor: pointer;
            font-size: 1.2rem;
            opacity: 0.6;
            transition: opacity 0.3s;
        `;
        
        toggleBtn.addEventListener('mouseenter', () => {
            toggleBtn.style.opacity = '1';
        });
        
        toggleBtn.addEventListener('mouseleave', () => {
            toggleBtn.style.opacity = '0.6';
        });
        
        toggleBtn.addEventListener('click', () => {
            const type = input.type === 'password' ? 'text' : 'password';
            input.type = type;
            toggleBtn.innerHTML = type === 'password' ? '👁️' : '🙈';
        });
        
        wrapper.style.position = 'relative';
        wrapper.appendChild(toggleBtn);
    });
}

// Uncomment to enable password visibility toggle
// createPasswordToggle();

console.log('Auth system initialized successfully!');