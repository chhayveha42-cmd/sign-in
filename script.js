const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const message = document.getElementById("message");

const togglePassword = document.getElementById("togglePassword");

// Show / Hide password
togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }

});

// Login validation
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    emailError.textContent = "";
    passwordError.textContent = "";
    message.textContent = "";

    let valid = true;

    // Check email
    if (email.value.trim() === "") {
        emailError.textContent = "Email is required.";
        valid = false;
    } else if (!email.value.includes("@")) {
        emailError.textContent = "Please enter a valid email.";
        valid = false;
    }

    // Check password
    if (password.value.trim() === "") {
        passwordError.textContent = "Password is required.";
        valid = false;
    } else if (password.value.length < 6) {
        passwordError.textContent =
            "Password must be at least 6 characters.";
        valid = false;
    }

    // Login successful
    if (valid) {
        message.textContent = "Sign in successful!";

        // Example:
        // window.location.href = "dashboard.html";
    }
});