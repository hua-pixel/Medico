// =========================
// REGISTER FORM
// =========================

const registerForm = document.querySelector(".register-form");

const firstName = document.getElementById("first-name");
const lastName = document.getElementById("last-name");
const emailPhone = document.getElementById("email-phone");

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

const terms = document.getElementById("terms");

const passwordHint = document.querySelector(".password-hint");


// =========================
// EMAIL / PHONE VALIDATION
// =========================

function validateEmailPhone(value) {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const phonePattern = /^(0\d{9}|\+94\d{9})$/;

    return emailPattern.test(value) || phonePattern.test(value);
}


// =========================
// PASSWORD VISIBILITY
// =========================

const passwordEyes = document.querySelectorAll(".password-input img");

passwordEyes.forEach((eye) => {

    eye.style.cursor = "pointer";

    eye.addEventListener("click", () => {

        const input = eye.parentElement.querySelector("input");

        if (input.type === "password") {

            input.type = "text";
            eye.setAttribute("aria-label", "Hide password");

        } else {

            input.type = "password";
            eye.setAttribute("aria-label", "Show password");

        }

    });

});


// =========================
// COMMON FIELD VALIDATION
// =========================

function setFieldState(field, state) {

    field.classList.remove("field-valid", "field-invalid");

    if (state === "valid") {
        field.classList.add("field-valid");
    }

    else if (state === "invalid") {
        field.classList.add("field-invalid");
    }

}


// =========================
// NAME VALIDATION
// =========================

[firstName, lastName].forEach((field) => {

    field.addEventListener("input", () => {

        if (field.value.trim() !== "") {

            setFieldState(field, "valid");

        } else {

            setFieldState(field, "normal");

        }

    });

});


// =========================
// EMAIL / PHONE VALIDATION
// =========================

emailPhone.addEventListener("input", () => {

    const value = emailPhone.value.trim();

    if (value === "") {

        setFieldState(emailPhone, "normal");

    }

    else if (validateEmailPhone(value)) {

        setFieldState(emailPhone, "valid");

    }

    else {

        setFieldState(emailPhone, "invalid");

    }

});


// =========================
// PASSWORD VALIDATION
// =========================

password.addEventListener("input", () => {

    const length = password.value.length;

    if (length === 0) {

        setFieldState(password, "normal");

        passwordHint.classList.remove("password-error-text");

    }

    else if (length < 8) {

        setFieldState(password, "invalid");

        passwordHint.classList.add("password-error-text");

    }

    else {

        setFieldState(password, "valid");

        passwordHint.classList.remove("password-error-text");

    }

    validateConfirmPassword();

});


// =========================
// CONFIRM PASSWORD VALIDATION
// =========================

function validateConfirmPassword() {

    if (confirmPassword.value === "") {

        setFieldState(confirmPassword, "normal");

        confirmPassword.setCustomValidity("");

    }

    else if (confirmPassword.value !== password.value) {

        setFieldState(confirmPassword, "invalid");

        confirmPassword.setCustomValidity(
            "Passwords do not match."
        );

    }

    else if (password.value.length >= 8) {

        setFieldState(confirmPassword, "valid");

        confirmPassword.setCustomValidity("");

    }

    else {

        setFieldState(confirmPassword, "normal");

        confirmPassword.setCustomValidity("");

    }

}

confirmPassword.addEventListener("input", validateConfirmPassword);

// =========================
// REGISTER FORM SUBMISSION
// =========================

registerForm.addEventListener("submit", (event) => {

    event.preventDefault();


    // Email / Phone Validation

    if (!validateEmailPhone(emailPhone.value.trim())) {

        emailPhone.setCustomValidity(
            "Enter a valid email address or phone number."
        );

        emailPhone.reportValidity();

        emailPhone.setCustomValidity("");

        return;

    }


    // Password Length Validation

    if (password.value.length < 8) {

        password.classList.add("password-error");

        passwordHint.classList.add("password-error-text");

        password.reportValidity();

        return;

    }


    // Confirm Password Validation

    if (password.value !== confirmPassword.value) {

        confirmPassword.setCustomValidity(
            "Passwords do not match."
        );

        confirmPassword.reportValidity();

        confirmPassword.setCustomValidity("");

        return;

    }


    // Terms and Conditions

    if (!terms.checked) {

        terms.setCustomValidity(
            "Please agree to the Terms & Conditions."
        );

        terms.reportValidity();

        terms.setCustomValidity("");

        return;

    }


    // Successful Validation

else {

    const pendingUser = {
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        email: emailPhone.value.trim().toLowerCase(),
        password: password.value
    };

    sessionStorage.setItem(
        "pendingUser",
        JSON.stringify(pendingUser)
    );

    window.location.href = "otp.html";

}

// ======================================
    // DYNAMIC TIME UPDATE (OPTIONAL)
    // ======================================

    function updateTime() {
        const timeElement = document.querySelector(".status-time");
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, "0");
        const minutes = String(now.getMinutes()).padStart(2, "0");
        
        if (timeElement) {
            timeElement.textContent = `${hours}:${minutes}`;
            timeElement.setAttribute("datetime", `${hours}:${minutes}`);
        }
    }

    // Update time every minute
    updateTime();
    setInterval(updateTime, 60000);
});

// =========================
// REGISTER PASSWORD TOGGLE
// =========================

const registerPasswordToggles = document.querySelectorAll(
    ".register-password-toggle"
);

registerPasswordToggles.forEach((toggle) => {

    toggle.addEventListener("click", function () {

        const targetId = this.dataset.target;
        const input = document.getElementById(targetId);

        const slash = this.querySelector(".eye-slash");

        if (input.type === "password") {

            input.type = "text";

            slash.style.display = "none";

            this.setAttribute("aria-label", "Hide password");

        } else {

            input.type = "password";

            slash.style.display = "block";

            this.setAttribute("aria-label", "Show password");

        }

    });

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