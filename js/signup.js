
document.addEventListener("DOMContentLoaded", function () {

    const signupForm = document.getElementById("signup-form");

    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const user = username.value.trim();
        const pass = password.value;
        const confirmPass = confirmPassword.value;

        if (user === "" || pass === "" || confirmPass === "") {
            alert("Please complete all account fields!");
            return;
        }

        if (pass.length < 5) {
            alert("Password must contain at least 5 characters!");
            return;
        }

        if (pass !== confirmPass) {
            alert("Passwords do not match! Please try again.");
            confirmPassword.value = "";
            confirmPassword.focus();
            return;
        }

        // GET EXISTING ACCOUNTS
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // CHECK IF USERNAME ALREADY EXISTS
        const existingUser = users.find(account =>
            account.username.toLowerCase() === user.toLowerCase()
        );

        if (existingUser) {
            alert("Username already exists! Please use another username.");
            return;
        }

        // SAVE NEW ACCOUNT
        users.push({
            username: user,
            password: pass
        });

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration Successful! Welcome to QCU Library.");

        window.location.href = "login.html";

    });

});
