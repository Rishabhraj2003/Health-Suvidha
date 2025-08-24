document.getElementById('register-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    // Simulate reading from users.json
    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if user already exists
    const userExists = users.find(user => user.email === email);
    if (userExists) {
        document.getElementById('register-response').innerText = 'User already exists.';
        return;
    }

    // Add new user
    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    document.getElementById('register-response').innerText = 'Registration successful!';
});

document.getElementById('login-form')?.addEventListener('submit', function(event) {
    event.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Simulate reading from users.json
    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if user exists
    const user = users.find(user => user.email === email && user.password === password);
    if (user) {
        document.getElementById('login-response').innerText = 'Login successful!';
        // Redirect or perform actions after successful login
    } else {
        document.getElementById('login-response').innerText = 'Invalid email or password.';
    }
});
function openWebpage() {
    window.open("http://127.0.0.1:5501/doctors.html", "_blank");
}


const citySelect = document.getElementById('citySelect');

    // Add an event listener to the select dropdown
    citySelect.addEventListener('change', function() {
        // Get the value of the selected option
        const selectedCity = citySelect.value;

        // If a valid URL is selected, navigate to that page
        if (selectedCity) {
            window.location.href = selectedCity;
        }
    });