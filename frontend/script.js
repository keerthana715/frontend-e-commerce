// Simple form validation and navigation logic

// Login form validation
document.getElementById('loginForm')?.addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (!email || !password) {
        alert('Please fill in all fields.');
        return;
    }

    // Simulate login (since no backend, just alert success and redirect to about page)
    alert('Login successful! (Simulated)');
    // Redirect to about page as requested
    window.location.href = 'about.html';
});

// Register form validation
document.getElementById('registerForm')?.addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (!name || !email || !password || !confirmPassword) {
        alert('Please fill in all fields.');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
    }

    // Simulate registration
    alert('Registration successful! (Simulated)');
    // Redirect to login page
    window.location.href = 'login.html';
});
