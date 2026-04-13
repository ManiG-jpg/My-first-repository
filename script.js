document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('pass');
    const submitBtn = document.querySelector('.submit-btn');
    const messageDiv = document.getElementById('message');

    // Toggle password visibility
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.textContent = type === 'password' ? 'Show' : 'Hide';
    });

    // Form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Clear previous messages
        messageDiv.textContent = '';
        messageDiv.className = 'message';

        // Get form values
        const username = document.getElementById('name').value.trim();
        const password = passwordInput.value.trim();
        const phone = document.getElementById('number').value.trim();

        // Basic validation
        if (!username || !password || !phone) {
            showMessage('Please fill in all fields.', 'error');
            return;
        }

        if (password.length < 6) {
            showMessage('Password must be at least 6 characters long.', 'error');
            return;
        }

        if (!/^\d{10}$/.test(phone)) {
            showMessage('Please enter a valid 10-digit phone number.', 'error');
            return;
        }

        // Simulate login process
        submitBtn.classList.add('loading');
        submitBtn.textContent = 'Logging in...';

        setTimeout(() => {
            // Simulate successful login (in real app, this would be an API call)
            showMessage('Login successful! Welcome back.', 'success');
            submitBtn.classList.remove('loading');
            submitBtn.textContent = 'Login';

            // Reset form after successful login
            setTimeout(() => {
                loginForm.reset();
                messageDiv.textContent = '';
                messageDiv.className = 'message';
            }, 2000);
        }, 2000);
    });

    function showMessage(text, type) {
        messageDiv.textContent = text;
        messageDiv.classList.add(type);
    }

    // Add input animations
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });
});document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    const messageDiv = document.getElementById('message');

    // Add loading class
    submitBtn.classList.add('loading');
    submitBtn.textContent = 'Logging in...';

    // Simulate login process
    setTimeout(() => {
        // Remove loading
        submitBtn.classList.remove('loading');
        submitBtn.textContent = 'Submit';

        // Check if fields are filled (basic validation)
        const username = document.getElementById('name').value;
        const password = document.getElementById('pass').value;
        const number = document.getElementById('number').value;

        if (username && password && number) {
            messageDiv.textContent = 'Login successful!';
            messageDiv.style.color = 'green';
            // Animate success
            messageDiv.style.animation = 'fadeIn 0.5s ease-out';
        } else {
            messageDiv.textContent = 'Please fill all fields.';
            messageDiv.style.color = 'red';
            messageDiv.style.animation = 'shake 0.5s ease-out';
        }
    }, 2000); // 2 second delay
});

// Add shake animation for errors
const style = document.createElement('style');
style.textContent = `
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
}
.message {
    text-align: center;
    margin-top: 20px;
    font-weight: 500;
}
`;
document.head.appendChild(style);