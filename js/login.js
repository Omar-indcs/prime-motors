// Login Page JavaScript

// Check if user is already logged in
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        const user = JSON.parse(currentUser);
        if (confirm('You are already logged in as ' + user.fullname + '. Continue to website?')) {
            window.location.href = '../welcome.html';
        } else {
            localStorage.removeItem('currentUser');
        }
    }
});

// Form submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    const data = Object.fromEntries(formData);

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Find user
    const user = users.find(u => u.email === data.email && u.password === data.password);

    if (user) {
        // Set current user
        localStorage.setItem('currentUser', JSON.stringify({
            id: user.id,
            fullname: user.fullname,
            email: user.email,
            preferred_brand: user.preferred_brand
        }));

        alert('✅ Welcome back, ' + user.fullname + '!');

        // Redirect based on preferred brand
        if (user.preferred_brand === 'bmw') {
            window.location.href = '../showroom-cars.html?brand=bmw';
        } else if (user.preferred_brand === 'toyota') {
            window.location.href = '../showroom-cars.html?brand=toyota';
        } else {
            window.location.href = '../welcome.html';
        }
    } else {
        alert('❌ Invalid email or password! Please try again.');
    }
});
