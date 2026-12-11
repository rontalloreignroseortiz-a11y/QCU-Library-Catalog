
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const message = document.getElementById("message");
    const togglePassword = document.getElementById("togglePassword");

    // Show and hide password
    togglePassword.addEventListener("click", function () {

        if (password.type === "password") {
            password.type = "text";
            togglePassword.textContent = "Hide";
        } else {
            password.type = "password";
            togglePassword.textContent = "Show";
        }

    });

    // Login verification
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get registered accounts
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Find matching account
        const account = users.find(user =>
            user.username.toLowerCase() === username.value.trim().toLowerCase() &&
            user.password === password.value
        );

        if (account) {

            localStorage.setItem("currentUser", account.username);

            message.textContent = "Login Successful! Welcome to QCU Library.";
            message.style.color = "green";

            setTimeout(function () {
                window.location.href = "index.html";
            }, 1500);

        } else {

            message.textContent = "Invalid username or password. Please try again.";
            message.style.color = "red";

        }

    });

});
