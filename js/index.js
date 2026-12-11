

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.querySelector(".main-nav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("change", function () {
            if (menuToggle.checked) {
                mainNav.classList.add("show-menu");
            } else {
                mainNav.classList.remove("show-menu");
            }
        });
    }

    
    const searchForm = document.querySelector(".search-bar");
    const searchInput = document.getElementById("search");

    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", function (event) {
            const searchValue = searchInput.value.trim();

            if (searchValue === "") {
                event.preventDefault();
                alert("Please enter a book title or keyword.");
            }
        });
    }

    
    const bookCards = document.querySelectorAll(".card");

    bookCards.forEach(function (card) {
        card.addEventListener("click", function () {
            const bookName = card.querySelector("h3").textContent;

            alert("You selected: " + bookName);
        });
    });


   
console.log("Welcome to QCU Library Website!");

// CHECK LOGGED-IN ACCOUNT
const currentUser = localStorage.getItem("currentUser");

const loginLink = document.getElementById("loginLink");
const signupLink = document.getElementById("signupLink");
const userDisplay = document.getElementById("userDisplay");
const logoutBtn = document.getElementById("logoutBtn");

if (currentUser) {

// CHANGE HOMEPAGE WHEN LOGGED IN
const heroTitle = document.getElementById("heroTitle");
const heroDescription = document.getElementById("heroDescription");
const createAccountBtn = document.getElementById("createAccountBtn");

if (heroTitle) {
    heroTitle.textContent = "Welcome to our Library, " + currentUser + "!";
}

if (heroDescription) {
    heroDescription.textContent =
        "Discover books, explore our catalog, and enjoy your reading experience at QCU Library.";
}

if (createAccountBtn) {
    createAccountBtn.style.display = "none";
}


    // Hide Login and Sign Up
    if (loginLink) loginLink.style.display = "none";
    if (signupLink) signupLink.style.display = "none";

    // Display username
    if (userDisplay) {
        userDisplay.textContent = "Hello, " + currentUser;
        userDisplay.style.display = "inline-block";
    }

    // Show Logout button
    if (logoutBtn) {
        logoutBtn.style.display = "inline-block";
    }

}

// LOGOUT
if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        localStorage.removeItem("currentUser");

        alert("You have successfully logged out!");

        window.location.href = "index.html";

    });

}

});


   
console.log("Welcome to QCU Library Website!");

// CHECK LOGGED-IN USER
const currentUser = localStorage.getItem("currentUser");

const loginLink = document.getElementById("loginLink");
const signupLink = document.getElementById("signupLink");
const userDisplay = document.getElementById("userDisplay");
const logoutBtn = document.getElementById("logoutBtn");

if (currentUser) {

    if (loginLink) loginLink.style.display = "none";
    if (signupLink) signupLink.style.display = "none";

    if (userDisplay) {
        userDisplay.textContent = "Hello, " + currentUser;
        userDisplay.style.display = "inline-block";
    }

    if (logoutBtn) {
        logoutBtn.style.display = "inline-block";
    }
}

// LOGOUT FUNCTION
if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("currentUser");
        window.location.href = "index.html";
    });
}