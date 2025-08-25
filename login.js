const loginJsContent = `
// Simulated credentials for demonstration
const validUsername = "user";
const validPassword = "password";

// Get DOM elements
const loginButton = document.getElementById('loginButton');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const messageDisplay = document.getElementById('message');

// Login button click event
loginButton.addEventListener('click', () => {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username === validUsername && password === validPassword) {
        messageDisplay.style.color = 'green';
        messageDisplay.textContent = 'Login successful!';
        // Redirect or proceed further
        // window.location.href = "dashboard.html";
    } else {
        messageDisplay.style.color = 'red';
        messageDisplay.textContent = 'Invalid username or password';
    }
});
`;

// Example: Saving the content into respective files
console.log("HTML File Content:");
console.log(htmlContent);

console.log("\nJavaScript File Content:");
console.log(loginJsContent);
