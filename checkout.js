/* =========================
   LOAD CHECKOUT DETAILS
========================= */

function loadCheckoutDetails() {

    const checkoutData = JSON.parse(
        sessionStorage.getItem("medicoCheckoutDraft") || "null"
    );

    if (!checkoutData) {
        console.log("No checkout data found");
        return;
    }

    // Generate dynamic order number
if (!checkoutData.orderNumber) {

    checkoutData.orderNumber = "#" + Math.floor(
        10000 + Math.random() * 90000
    );

    sessionStorage.setItem(
        "medicoCheckoutDraft",
        JSON.stringify(checkoutData)
    );

}

// Display order number
document.getElementById("checkoutOrderNumber").textContent =
    checkoutData.orderNumber;

    document.getElementById("checkoutPharmacy").textContent =
        checkoutData.pharmacyName;

    document.getElementById("checkoutSubtotal").textContent =
        checkoutData.subtotal.toFixed(2);

    document.getElementById("checkoutDelivery").textContent =
        checkoutData.deliveryFee.toFixed(2);

    document.getElementById("checkoutTotal").textContent =
        "Rs. " + checkoutData.total.toFixed(2);

}

// Update current date
const orderDate = document.getElementById("checkoutOrderDate");

const today = new Date();

const formattedDate = today.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
});

orderDate.textContent = formattedDate;

// Load checkout data
loadCheckoutDetails();

// =========================
// DISPLAY USER'S SAVED CARD
// =========================

function displaySavedCard() {

    const currentUser = JSON.parse(
        localStorage.getItem("medicoCurrentUser") ||
        sessionStorage.getItem("medicoCurrentUser") ||
        "null"
    );

    const paymentTitle = document.getElementById("onlinePaymentTitle");

    if (!paymentTitle) return;

    // Default text for users without saved cards
    paymentTitle.textContent = "Online Payment (Visa, Master, Amex)";

    if (!currentUser || !currentUser.email) return;

    const cardKey = "medicoSavedCard_" +
        encodeURIComponent(currentUser.email.toLowerCase());

    const savedCard = JSON.parse(
        localStorage.getItem(cardKey) || "null"
    );

    if (!savedCard) return;

    const cardNames = {
        visa: "Visa",
        master: "Mastercard",
        amex: "Amex"
    };

    paymentTitle.textContent =
        `${cardNames[savedCard.cardType]} •••• ${savedCard.lastFourDigits}`;

}

displaySavedCard();

/* =========================
   CHECKOUT FORM VALIDATION
========================= */

const nameInput = document.querySelector(".name-field input");
const addressInput = document.querySelector(".address-field textarea");
const contactInput = document.querySelector(".contact-field input");

const confirmButton = document.querySelector(".confirm-order");

const paymentOptions = document.querySelectorAll('input[name="payment"]');
const deliveryOptions = document.querySelectorAll('input[name="delivery"]');


/* Check Email or Phone */

function validateContact(value) {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const phonePattern = /^(?:\+?\d{1,3}[- ]?)?(?:\d[- ]?){7,14}\d$/;

    return emailPattern.test(value) || phonePattern.test(value);
}


/* Validate Individual Fields */

function validateField(input, isValid) {

    if (input.value.trim() === "") {

        input.classList.remove("valid-field", "invalid-field");

        return false;
    }

    if (isValid) {

        input.classList.add("valid-field");
        input.classList.remove("invalid-field");

        return true;

    } else {

        input.classList.add("invalid-field");
        input.classList.remove("valid-field");

        return false;
    }
}


/* Check Complete Form */

function checkCheckoutForm() {

    const nameValid = validateField(
        nameInput,
        nameInput.value.trim() !== ""
    );

    const addressValid = validateField(
        addressInput,
        addressInput.value.trim() !== ""
    );

    const contactValid = validateField(
        contactInput,
        validateContact(contactInput.value.trim())
    );

    const paymentSelected =
        document.querySelector('input[name="payment"]:checked');

    const deliverySelected =
        document.querySelector('input[name="delivery"]:checked');


    confirmButton.disabled = !(
        nameValid &&
        addressValid &&
        contactValid &&
        paymentSelected &&
        deliverySelected
    );
}


/* Input Events */

nameInput.addEventListener("input", checkCheckoutForm);

addressInput.addEventListener("input", checkCheckoutForm);

contactInput.addEventListener("input", checkCheckoutForm);


/* Radio Events */

paymentOptions.forEach(function (option) {

    option.addEventListener("change", function () {

        checkCheckoutForm();

        if (this.value === "online") {

            const currentUser = JSON.parse(
                localStorage.getItem("medicoCurrentUser") ||
                sessionStorage.getItem("medicoCurrentUser") ||
                "null"
            );

            let savedCard = null;

            if (currentUser && currentUser.email) {

                const cardKey = "medicoSavedCard_" +
                    encodeURIComponent(currentUser.email.toLowerCase());

                savedCard = JSON.parse(
                    localStorage.getItem(cardKey) || "null"
                );

            }

            if (savedCard) {

                sessionStorage.setItem(
                    "medicoSelectedPayment",
                    "online"
                );

                // Saved card already available.
                // Stay on Checkout.

                return;

            }

            sessionStorage.setItem(
                "medicoSelectedPayment",
                "online"
            );

            window.location.href = "payment.html";

        }

    });

});

deliveryOptions.forEach(function (option) {

    option.addEventListener("change", checkCheckoutForm);

});

/* =========================
   CHECKOUT POPUP
========================= */

const checkoutContent = document.querySelector(".checkout-content");


function showCheckoutPopup(title, message, icon) {

    const overlay = document.createElement("div");

    overlay.className = "checkout-popup-overlay";

    overlay.innerHTML = `

        <div class="checkout-popup">

            <div class="popup-icon">${icon}</div>

            <h2>${title}</h2>

            <p>${message}</p>

            <button type="button" class="popup-ok-btn">OK</button>

        </div>

    `;

    checkoutContent.appendChild(overlay);

    overlay.querySelector(".popup-ok-btn").addEventListener("click", function () {

        overlay.remove();

        if (title === "Order Cancelled!") {

            window.location.href = "home.html";

        }

    });

}


document.querySelector(".cancel-order").addEventListener("click", function () {

    showCancelConfirmation();

});

function showCancelConfirmation() {

    const overlay = document.createElement("div");

    overlay.className = "checkout-popup-overlay";

    overlay.innerHTML = `

        <div class="checkout-popup cancel-popup">

            <div class="popup-icon">!</div>

            <h2>Cancel Order?</h2>

            <p>Are you sure you want to cancel this order?</p>

            <div class="cancel-popup-actions">

                <button type="button" class="go-back-btn">Go Back</button>

                <button type="button" class="yes-cancel-btn">Yes, Cancel</button>

            </div>

        </div>

    `;

    checkoutContent.appendChild(overlay);


    // Go Back
    overlay.querySelector(".go-back-btn").addEventListener("click", function () {

        window.location.href = "prescription.html";

    });


    // Yes, Cancel

 overlay.querySelector(".yes-cancel-btn").addEventListener("click", function () {

        window.location.href = "home.html";

    const currentUser = JSON.parse(
        sessionStorage.getItem("medicoCurrentUser") || "null"
    );

    const checkoutData = JSON.parse(
        sessionStorage.getItem("medicoCheckoutDraft") || "null"
    );

    if (!currentUser || !currentUser.email || !checkoutData) {
        console.error("User or checkout data missing!");
        return;
    }

    const ordersKey = "medicoOrders_" +
        encodeURIComponent(currentUser.email.toLowerCase());

    let savedOrders = JSON.parse(
        localStorage.getItem(ordersKey) || "[]"
    );

    console.log("CANCEL ORDER NUMBER:", checkoutData.orderNumber);
    console.log("ORDERS BEFORE CANCEL:", savedOrders);

    // Remove matching order only
    const updatedOrders = savedOrders.filter(order => {

        return String(order.orderNumber) !==
            String(checkoutData.orderNumber);

    });

    localStorage.setItem(
        ordersKey,
        JSON.stringify(updatedOrders)
    );

    console.log("ORDERS AFTER CANCEL:", updatedOrders);

    sessionStorage.removeItem("medicoCheckoutDraft");

    showCheckoutPopup(
        "Order Cancelled!",
        "Your checkout order has been cancelled successfully.",
        "✓"
    );

});
}

/* CONFIRM ORDER CLICK */

confirmButton.addEventListener("click", function () {

    if (confirmButton.disabled) return;

    showConfirmConfirmation();

});


function showConfirmConfirmation() {

    const overlay = document.createElement("div");

    overlay.className = "checkout-popup-overlay";

    overlay.innerHTML = `

        <div class="checkout-popup success-popup">

            <div class="popup-icon">?</div>

            <h2>Confirm Order?</h2>

            <p>Are you sure you want to confirm this order?</p>

            <div class="cancel-popup-actions">

                <button type="button" class="go-back-btn">
                    Go Back
                </button>

                <button type="button" class="yes-confirm-btn">
                    Yes, Confirm
                </button>

            </div>

        </div>

    `;


    checkoutContent.appendChild(overlay);


    // Go Back
overlay.querySelector(".go-back-btn").addEventListener("click", function () {

    window.location.href = "prescription.html";

});


  // Yes, Confirm
overlay.querySelector(".yes-confirm-btn").addEventListener("click", function () {

    window.location.href = "order.html";

    const selectedPayment = document.querySelector(
        'input[name="payment"]:checked'
    );

    const checkoutData = JSON.parse(
        sessionStorage.getItem("medicoCheckoutDraft") || "null"
    );

    const currentUser = JSON.parse(
        sessionStorage.getItem("medicoCurrentUser") || "null"
    );

    if (!checkoutData || !selectedPayment || !currentUser || !currentUser.email) {
        console.error("Checkout details, payment or user details missing!");
        return;
    }

    // Save payment method
    checkoutData.paymentMethod = selectedPayment.value;

    // Save order date
    checkoutData.orderDate = new Date().toISOString();

    // Update checkout draft
    sessionStorage.setItem(
        "medicoCheckoutDraft",
        JSON.stringify(checkoutData)
    );

    // USER-SPECIFIC ORDER STORAGE
    const ordersKey = "medicoOrders_" +
        encodeURIComponent(currentUser.email.toLowerCase());

    // Get previous orders
    const savedOrders = JSON.parse(
        localStorage.getItem(ordersKey) || "[]"
    );

    // Add newest order
    savedOrders.push(checkoutData);

    // Save all orders
    localStorage.setItem(
        ordersKey,
        JSON.stringify(savedOrders)
    );

    console.log("ORDER SAVED:", checkoutData);
    console.log("ALL USER ORDERS:", savedOrders);

    // Show success notification on order page
    sessionStorage.setItem("showOrderSuccess", "true");

    overlay.remove();

    console.log("ORDER CONFIRMED - NAVIGATING TO ORDER PAGE");

window.location.href = "order.html";
});
}

document.querySelector(".back-btn").addEventListener("click", function () {
    window.location.href = "home.html";
});

// =========================
// BOTTOM NAVIGATION
// =========================

const navButtons = document.querySelectorAll(".nav-btn");

const navPages = [
    "home.html",
    "activity.html",
    "cart.html",
    "profile.html"
];

navButtons.forEach((button, index) => {

    button.addEventListener("click", function () {

        window.location.href = navPages[index];

    });

});

// ======================================
// DYNAMIC TIME UPDATE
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

updateTime();

setInterval(updateTime, 60000);