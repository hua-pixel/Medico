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

    // ======================================
// RESPONSIVE SAVE BUTTON POSITION
// ======================================

function updateSaveButtonPosition() {

    const securityNote = document.querySelector(".payment-security");
    const saveButton = document.querySelector(".save-payment-btn");

    if (window.innerWidth < 402) {

        const noteBottom =
            securityNote.offsetTop + securityNote.offsetHeight;

        saveButton.style.top = `${noteBottom + 24}px`;

    } else {

        saveButton.style.top = "";
    }
}

window.addEventListener("load", updateSaveButtonPosition);
window.addEventListener("resize", updateSaveButtonPosition);

/* =========================
   PAYMENT ELEMENTS
========================= */

const cardTypes = document.querySelectorAll(
    'input[name="card-type"]'
);

const cardholderInput = document.getElementById("cardholder-name");
const cardNumberInput = document.getElementById("card-number");
const expiryInput = document.getElementById("expiry-date");
const cvvInput = document.getElementById("cvv");

const saveButton = document.querySelector(".save-payment-btn");
const paymentError = document.getElementById("payment-error");
const cardSuccessBackdrop = document.getElementById("card-success-backdrop");


/* =========================
   CARD NUMBER FORMATTING
========================= */

cardNumberInput.addEventListener("input", function () {

    let value = this.value.replace(/\D/g, "");

    value = value.substring(0, 16);

    this.value = value.replace(/(.{4})/g, "$1 ").trim();

});


/* =========================
   EXPIRY DATE FORMATTING
========================= */

expiryInput.addEventListener("input", function () {

    let value = this.value.replace(/\D/g, "");

    value = value.substring(0, 4);

    if (value.length >= 3) {
        value = value.substring(0, 2) + " / " + value.substring(2);
    }

    this.value = value;

});


/* =========================
   CVV INPUT
========================= */

cvvInput.addEventListener("input", function () {

    this.value = this.value.replace(/\D/g, "").substring(0, 4);

});


/* =========================
   VALIDATION FUNCTIONS
========================= */

function validateCardholder() {

    return cardholderInput.value.trim().length >= 2;

}


function validateCardNumber() {

    const number = cardNumberInput.value.replace(/\D/g, "");

    return number.length >= 13 && number.length <= 19;

}


function validateExpiry() {

    const value = expiryInput.value.trim();

    const match = value.match(/^(\d{2})\s*\/\s*(\d{2})$/);

    if (!match) return false;

    const month = Number(match[1]);
    const year = 2000 + Number(match[2]);

    if (month < 1 || month > 12) return false;

    const today = new Date();

    const currentMonth = today.getMonth() + 1;
    const currentYear = today.getFullYear();

    return (
        year > currentYear ||
        (year === currentYear && month >= currentMonth)
    );

}


function validateCVV() {

    const selectedCard = document.querySelector(
        'input[name="card-type"]:checked'
    );

    if (!selectedCard) return false;

    const requiredLength = selectedCard.value === "amex" ? 4 : 3;

    return cvvInput.value.length === requiredLength;

}


/* =========================
   FIELD VALIDATION STYLES
========================= */

function updateField(input, isValid) {

    if (input.value.trim() === "") {

        input.classList.remove("valid-field", "invalid-field");

        return;
    }

    input.classList.toggle("valid-field", isValid);
    input.classList.toggle("invalid-field", !isValid);

}

/* =========================
   HIDE ERROR WHILE TYPING
========================= */

const paymentInputs = [
    cardholderInput,
    cardNumberInput,
    expiryInput,
    cvvInput
];

paymentInputs.forEach(input => {
    input.addEventListener("input", function () {
        paymentError.classList.remove("show");
        paymentError.textContent = "";
    });
});

cardTypes.forEach(radio => {
    radio.addEventListener("change", function () {
        paymentError.classList.remove("show");
        paymentError.textContent = "";
    });
});


/* =========================
   SAVE CARD DETAILS
========================= */

saveButton.addEventListener("click", function () {

    const selectedCard = document.querySelector(
        'input[name="card-type"]:checked'
    );

    const cardholderValid = validateCardholder();
    const cardNumberValid = validateCardNumber();
    const expiryValid = validateExpiry();
    const cvvValid = validateCVV();

    updateField(cardholderInput, cardholderValid);
    updateField(cardNumberInput, cardNumberValid);
    updateField(expiryInput, expiryValid);
    updateField(cvvInput, cvvValid);

    if (
        !selectedCard ||
        !cardholderValid ||
        !cardNumberValid ||
        !expiryValid ||
        !cvvValid
    ) {

        paymentError.textContent = "Please enter valid card details.";
        paymentError.style.color = "#FF0000";
        paymentError.classList.add("show");

        return;
    }

    const currentUser = JSON.parse(
        localStorage.getItem("medicoCurrentUser") ||
        sessionStorage.getItem("medicoCurrentUser") ||
        "null"
    );

    if (!currentUser || !currentUser.email) {

        paymentError.textContent = "Please login first.";
        paymentError.classList.add("show");

        return;
    }

    const savedCard = {

        cardType: selectedCard.value,

        lastFourDigits: cardNumberInput.value
            .replace(/\D/g, "")
            .slice(-4)

    };

    const cardKey = "medicoSavedCard_" +
        encodeURIComponent(currentUser.email.toLowerCase());

    localStorage.setItem(
        cardKey,
        JSON.stringify(savedCard)
    );

    sessionStorage.setItem(
        "medicoSelectedPayment",
        "online"
    );

    paymentError.classList.remove("show");

    cardSuccessBackdrop.classList.add("show");

    setTimeout(function () {

        window.location.href = "checkout.html";

    }, 3000);

});

/* =========================
   BACK TO CHECKOUT
========================= */

const backButton = document.querySelector(".back-btn");

backButton.addEventListener("click", function () {

    window.location.href = "checkout.html";

});