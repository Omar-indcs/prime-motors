// Register Page JavaScript

// Password strength checker
document.getElementById('password').addEventListener('input', function() {
    const password = this.value;
    const strengthDiv = document.getElementById('passwordStrength');

    if (password.length === 0) {
        strengthDiv.textContent = '';
        return;
    }

    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/)) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;

    if (strength <= 2) {
        strengthDiv.textContent = '⚠️ Weak password';
        strengthDiv.className = 'password-strength strength-weak';
    } else if (strength <= 3) {
        strengthDiv.textContent = '⚡ Medium password';
        strengthDiv.className = 'password-strength strength-medium';
    } else {
        strengthDiv.textContent = '✓ Strong password';
        strengthDiv.className = 'password-strength strength-strong';
    }
});

// Form submission
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    const data = Object.fromEntries(formData);

    // Validate password match
    if (data.password !== data.confirm_password) {
        alert('❌ Passwords do not match!');
        return;
    }

    // Validate password strength
    if (data.password.length < 6) {
        alert('❌ Password must be at least 6 characters long!');
        return;
    }

    // Store user data in localStorage (simulated database)
    let users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if email already exists
    if (users.some(user => user.email === data.email)) {
        alert('❌ Email already registered! Please login instead.');
        return;
    }

    // Add new user
    const newUser = {
        id: Date.now(),
        fullname: data.fullname,
        email: data.email,
        phone: data.phone,
        password: data.password, // In production, this should be hashed!
        preferred_brand: data.preferred_brand,
        created_at: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // Set current user
    localStorage.setItem('currentUser', JSON.stringify({
        id: newUser.id,
        fullname: newUser.fullname,
        email: newUser.email
    }));

    alert('✅ Account created successfully! Welcome ' + data.fullname + '!');

    // Redirect based on preferred brand
    if (data.preferred_brand === 'bmw') {
        window.location.href = '../showroom-cars.html?brand=bmw';
    } else if (data.preferred_brand === 'toyota') {
        window.location.href = '../showroom-cars.html?brand=toyota';
    } else {
        window.location.href = '../welcome.html';
    }
});
