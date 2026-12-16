// =========================
// GET REGISTERED USERS
// =========================

const registeredUsers = JSON.parse(
    localStorage.getItem("medicoUsers") || "[]"
);

// Support previously registered single user

const legacyUser = JSON.parse(
    localStorage.getItem("medicoUser") || "null"
);

if (legacyUser) {

    const alreadyExists = registeredUsers.some(
        user => user.email.toLowerCase() === legacyUser.email.toLowerCase()
    );

    if (!alreadyExists) {
        registeredUsers.push(legacyUser);
    }

    // Migrate old account into multiple-user storage

    localStorage.setItem(
        "medicoUsers",
        JSON.stringify(registeredUsers)
    );

}


// Find user using email or phone

function getMatchingUser() {

    const contactValue = contactInput.value.trim().toLowerCase();

    return registeredUsers.find(
        user => user.email.toLowerCase() === contactValue
    );

}
// =========================
// CONTACT VALIDATION
// =========================

const contactInput = document.getElementById("email");
const contactError = document.getElementById("contact-error");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^(0\d{9}|\+94\d{9})$/;

contactInput.addEventListener("input", function () {

    const value = this.value.trim();

    const isValid =
        emailPattern.test(value) ||
        phonePattern.test(value);

    this.classList.toggle("field-valid", value !== "" && isValid);
    this.classList.toggle("field-invalid", value !== "" && !isValid);

    contactError.style.display = "none";
    contactError.textContent = "";

    loginError.textContent = "";
    loginError.style.display = "none";

});


// =========================
// PASSWORD VALIDATION
// =========================

const passwordInput = document.getElementById("password");
const loginError = document.getElementById("login-error");


passwordInput.addEventListener("input", function () {

    const value = this.value;

    loginError.textContent = "";
    loginError.style.display = "none";

    if (value.length === 0) {

        this.classList.remove("field-valid", "field-invalid");

        return;
    }

    const matchingUser = getMatchingUser();

    // No matching email: don't validate password yet
    if (!matchingUser) {

        this.classList.remove("field-valid", "field-invalid");

        return;
    }

    // Check password only when email matches
    if (value === matchingUser.password) {

        this.classList.add("field-valid");
        this.classList.remove("field-invalid");

    } else {

        this.classList.add("field-invalid");
        this.classList.remove("field-valid");

    }

});




// =========================
// SHOW / HIDE PASSWORD
// =========================

const passwordToggle = document.getElementById("password-toggle");
const eyeSlash = document.getElementById("eye-slash");

// Initially password is hidden
eyeSlash.style.display = "block";

passwordToggle.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        eyeSlash.style.display = "none";

        passwordToggle.setAttribute(
            "aria-label",
            "Hide password"
        );

    } else {

        passwordInput.type = "password";

        eyeSlash.style.display = "block";

        passwordToggle.setAttribute(
            "aria-label",
            "Show password"
        );

    }

});


// =========================
// LOGIN FORM VALIDATION
// =========================

const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const contactValue = contactInput.value.trim().toLowerCase();
    const passwordValue = passwordInput.value;

    const matchingUser = getMatchingUser();

    if (contactValue === "" || passwordValue === "") {

        loginError.textContent =
            "Please enter your email/phone number and password.";

        loginError.style.display = "block";

    }

    else if (!matchingUser) {

        loginError.textContent =
            "No registered account found. Please register first.";

        loginError.style.display = "block";

    }

    else if (passwordValue !== matchingUser.password) {

        loginError.textContent =
            "Invalid email/phone number or password. Please try again.";

        loginError.style.display = "block";

    }

    else {

        loginError.style.display = "none";

// =========================
// SAVE CURRENTLY LOGGED-IN USER
// =========================

const currentUser = {
    email: matchingUser.email,
    firstName: matchingUser.firstName,
    lastName: matchingUser.lastName
};

// Persistent login data
localStorage.setItem(
    "medicoCurrentUser",
    JSON.stringify(currentUser)
);

// Maintain session storage for existing screens
sessionStorage.setItem(
    "medicoCurrentUser",
    JSON.stringify(currentUser)
);

sessionStorage.setItem("loginSuccess", "true");

console.log("LOGIN SAVED USER:", currentUser);

window.location.assign("home.html");

    }

});

// =========================
// DYNAMIC TIME UPDATE
// =========================

function updateTime() {

    const timeElements = document.querySelectorAll(".status-time");

    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    timeElements.forEach((timeElement) => {

        timeElement.textContent = `${hours}:${minutes}`;

        timeElement.setAttribute("datetime", `${hours}:${minutes}`);

    });

}

updateTime();

setInterval(updateTime, 60000);