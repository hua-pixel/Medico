/* =========================
   OTP NOTIFICATION
========================= */

const notificationBackdrop = document.getElementById("notification-backdrop");
const notificationOtp = document.getElementById("notification-otp");
const copyOtpIcon = document.querySelector(".copy-otp-icon");
const markReadButton = document.getElementById("mark-as-read");

const demoOtp = "482916";


// Show notification after 5 seconds

window.addEventListener("load", function () {

    setTimeout(function () {
        notificationBackdrop.classList.add("show");
    }, 5000);

});


// Copy OTP

async function copyOtp() {

    try {

        await navigator.clipboard.writeText(demoOtp);

    } catch (error) {

        console.error("Unable to copy OTP:", error);

    }

}

notificationOtp.addEventListener("click", copyOtp);
copyOtpIcon.addEventListener("click", copyOtp);


// Close notification

markReadButton.addEventListener("click", function () {

    notificationBackdrop.classList.remove("show");

});


/* =========================
   OTP INPUT VALIDATION
========================= */

const otpInputs = document.querySelectorAll(".otp-box");
const doneButton = document.querySelector(".otp-done-button");
const otpError = document.getElementById("otp-error");


// Initially disable Done button

doneButton.disabled = true;


// Get entered OTP

function getEnteredOtp() {

    return Array.from(otpInputs)
        .map(input => input.value)
        .join("");

}


// Validate OTP

function validateOtp() {

    const enteredOtp = getEnteredOtp();

    // Less than 6 digits

    if (enteredOtp.length !== 6) {

        doneButton.disabled = true;
        doneButton.style.background = "rgba(166,166,166,.4)";
        doneButton.style.cursor = "not-allowed";

        otpInputs.forEach(input => {
            input.style.borderColor = "#00A5CF";
        });

        otpError.textContent = "";

        return;

    }

    // Six digits entered

    doneButton.disabled = false;
    doneButton.style.background = "#00A5CF";
    doneButton.style.cursor = "pointer";


    // Correct OTP

    if (enteredOtp === demoOtp) {

    otpInputs.forEach(input => {
        input.style.borderColor = "#7AE582";
    });

    otpError.textContent = "";

} else {

    otpInputs.forEach(input => {
        input.style.borderColor = "#FF3B30";
    });

}

}


// Input event

otpInputs.forEach((input, index) => {

    input.addEventListener("input", function () {

        this.value = this.value.replace(/[^0-9]/g, "").slice(0, 1);

        if (this.value.length === 1 && index < 5) {

            otpInputs[index + 1].focus();

        }

        validateOtp();

    });


    // Backspace navigation

    input.addEventListener("keydown", function (event) {

        if (event.key === "Backspace" && this.value === "" && index > 0) {

            otpInputs[index - 1].focus();

        }

    });

});


// Paste OTP

otpInputs.forEach(input => {

    input.addEventListener("paste", function (event) {

        event.preventDefault();

        const pastedValue = event.clipboardData
            .getData("text")
            .replace(/[^0-9]/g, "")
            .slice(0, 6);

        otpInputs.forEach((box, i) => {

            box.value = pastedValue[i] || "";

        });

        validateOtp();

        const nextEmpty = Array.from(otpInputs)
            .find(box => box.value === "");

        if (nextEmpty) {
            nextEmpty.focus();
        } else {
            otpInputs[5].focus();
        }

    });

});


doneButton.addEventListener("click", function () {

    const enteredOtp = getEnteredOtp();

    if (enteredOtp === demoOtp) {

        const pendingUser = JSON.parse(
            sessionStorage.getItem("pendingUser") || "null"
        );

        if (!pendingUser) {
            otpError.textContent = "Registration details not found. Please register again.";
            return;
        }

        // Get existing registered users

const registeredUsers = JSON.parse(
    localStorage.getItem("medicoUsers") || "[]"
);

// Check existing user

const userExists = registeredUsers.some(
    user => user.email.toLowerCase() === pendingUser.email.toLowerCase()
);

if (userExists) {

    otpError.textContent =
        "An account with this email/phone number already exists.";

    return;

}

// Add new user

registeredUsers.push(pendingUser);

// Save all users

localStorage.setItem(
    "medicoUsers",
    JSON.stringify(registeredUsers)
);

        // Clear temporary registration details
        sessionStorage.removeItem("pendingUser");

        otpError.textContent = "";

        // Navigate to Login screen
        window.location.href = "login.html";

    } else {

        otpError.textContent = "Invalid OTP. Please try again.";

    }

});


/* =========================
   RESEND OTP COUNTDOWN
========================= */

const resendLink = document.querySelector(".resend-link");

let countdown = 30;

let countdownInterval;


// Start countdown

function startResendCountdown() {

    countdown = 30;

    resendLink.style.pointerEvents = "none";
    resendLink.style.opacity = "0.5";

    resendLink.textContent = `Resend OTP (${countdown}s)`;

    clearInterval(countdownInterval);

    countdownInterval = setInterval(function () {

        countdown--;

        resendLink.textContent = `Resend OTP (${countdown}s)`;

        if (countdown <= 0) {

            clearInterval(countdownInterval);

            resendLink.textContent = "Resend OTP";

            resendLink.style.pointerEvents = "auto";
            resendLink.style.opacity = "1";

        }

    }, 1000);

}


// Start countdown when screen loads

startResendCountdown();


// Resend OTP

resendLink.addEventListener("click", function (event) {

    event.preventDefault();

    if (countdown > 0) return;

    // Clear OTP inputs

    otpInputs.forEach(input => {

        input.value = "";
        input.style.borderColor = "#00A5CF";

    });

    // Show OTP notification again

notificationBackdrop.classList.remove("show");

setTimeout(function () {
    notificationBackdrop.classList.add("show");
}, 100);

    // Disable Done button

    doneButton.disabled = true;
    doneButton.style.background = "rgba(166,166,166,.4)";
doneButton.style.cursor = "not-allowed";

    // Clear error

    otpError.textContent = "";

    // Focus first input

    otpInputs[0].focus();

    // Restart countdown

    startResendCountdown();

});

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