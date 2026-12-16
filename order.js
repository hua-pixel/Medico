// ======================================
// ORDER SUMMARY - DOWNLOAD FUNCTIONALITY
// ======================================

// DOWNLOAD BUTTON
const downloadBtn = document.getElementById("downloadBtn");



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


// ======================================
// DOWNLOAD PROGRESS ELEMENTS
// ======================================

const downloadBackdrop = document.getElementById("downloadBackdrop");
const downloadPercentage = document.getElementById("downloadPercentage");
const downloadProgress = document.getElementById("downloadProgress");
const downloadTitle = document.getElementById("downloadTitle");
const downloadMessage = document.getElementById("downloadMessage");
const goToFileBtn = document.getElementById("goToFileBtn");

let downloadInterval;


// ======================================
// DOWNLOAD BUTTON CLICK
// ======================================

downloadBtn.addEventListener("click", () => {

    // Button state
    downloadBtn.classList.add("downloading");
    downloadBtn.disabled = true;

    // Show notification
    downloadBackdrop.style.display = "flex";

    // Reset progress
    let progress = 0;

    goToFileBtn.style.display = "none";

    downloadPercentage.textContent = "0%";
    downloadProgress.style.width = "0%";

    downloadTitle.textContent = "Document Downloading";

    downloadMessage.textContent =
        "Please wait while your document is downloading.";


    // Start progress
    downloadInterval = setInterval(() => {

        progress += 1;

        downloadPercentage.textContent = `${progress}%`;
        downloadProgress.style.width = `${progress}%`;


        // Download completed
        if (progress >= 100) {

            clearInterval(downloadInterval);

            downloadTitle.textContent = "Download Successful!";

            downloadMessage.textContent =
                "Your document has been downloaded successfully.";

            downloadPercentage.textContent = "100%";

            goToFileBtn.style.display = "block";

        }

    }, 50);

});

const orderAnimation = lottie.loadAnimation({
    container: document.getElementById("orderSuccessAnimation"),
    renderer: "svg",
    loop: false,
    autoplay: true,
    path: "assets/Order Placed.json"
});

const cancelOrderBtn = document.getElementById("cancelOrderBtn");

const cancelConfirmBackdrop = document.getElementById("cancelConfirmBackdrop");

const confirmCancelBtn = document.getElementById("confirmCancelBtn");

const keepOrderBtn = document.getElementById("keepOrderBtn");


cancelOrderBtn.addEventListener("click", () => {

    cancelConfirmBackdrop.style.display = "flex";

    requestAnimationFrame(() => {
        cancelConfirmBackdrop.classList.add("show");
    });

});


// NO - KEEP THE ORDER

keepOrderBtn.addEventListener("click", () => {

    cancelConfirmBackdrop.style.display = "none";

});


const cancelSuccessToast = document.getElementById("cancelSuccessToast");

confirmCancelBtn.addEventListener("click", () => {

    // Close confirmation modal
    cancelConfirmBackdrop.classList.remove("show");

    setTimeout(() => {

        cancelConfirmBackdrop.style.display = "none";

        // GET CURRENT USER
        const currentUser = JSON.parse(
            sessionStorage.getItem("medicoCurrentUser") || "null"
        );

        // GET CHECKOUT DATA
        const checkoutData = JSON.parse(
            sessionStorage.getItem("medicoCheckoutDraft") || "null"
        );

        if (!currentUser || !currentUser.email || !checkoutData) {
            console.error("User or order details missing!");
            return;
        }

        // USER ORDERS STORAGE KEY
        const ordersKey = "medicoOrders_" +
            encodeURIComponent(currentUser.email.toLowerCase());

        // GET SAVED ORDERS
        let savedOrders = JSON.parse(
            localStorage.getItem(ordersKey) || "[]"
        );

        console.log("CANCEL ORDER:", checkoutData.orderNumber);
        console.log("BEFORE CANCEL:", savedOrders);

        // REMOVE ONLY THE MATCHING ORDER
        const updatedOrders = savedOrders.filter(order => {

            return String(order.orderNumber) !==
                String(checkoutData.orderNumber);

        });

        // SAVE UPDATED ORDERS
        localStorage.setItem(
            ordersKey,
            JSON.stringify(updatedOrders)
        );

        console.log("AFTER CANCEL:", updatedOrders);

        // REMOVE CHECKOUT DRAFT
        sessionStorage.removeItem("medicoCheckoutDraft");

        // SHOW SUCCESS NOTIFICATION
        cancelSuccessToast.style.display = "flex";

        // NAVIGATE HOME
        setTimeout(() => {
            window.location.href = "home.html";
        }, 1500);

    }, 250);

});

// ======================================
// ORDER CONFIRMED SUCCESS NOTIFICATION
// ======================================

const orderSuccessToast = document.getElementById("orderSuccessToast");

// ======================================
// ORDER SUCCESS TOAST ANIMATION
// ======================================
function showOrderSuccessToast() {
     const shouldShowToast =
        sessionStorage.getItem("showOrderSuccess");

    if (shouldShowToast === "true" && orderSuccessToast) {

        sessionStorage.removeItem("showOrderSuccess");

        // MOVE IN
        orderSuccessToast.classList.remove("hide");
        orderSuccessToast.classList.add("show");

        // Wait 3.5 seconds
        setTimeout(() => {

            // MOVE OUT
            orderSuccessToast.classList.remove("show");
            orderSuccessToast.classList.add("hide");

            // Remove after animation
            setTimeout(() => {

                orderSuccessToast.style.display = "none";

            }, 500);

        }, 3500);

    }
}

showOrderSuccessToast();

// ======================================
// DYNAMIC ORDER SUMMARY
// ======================================

function loadOrderDetails() {

    const checkoutData = JSON.parse(
        sessionStorage.getItem("medicoCheckoutDraft") || "null"
    );

    if (!checkoutData) {
        console.log("No checkout details found!");
        return;
    }

    // SUBTOTAL
    const subtotal = document.getElementById("orderSubtotal");

    if (subtotal) {
        subtotal.textContent =
            "Rs. " + checkoutData.subtotal.toFixed(2);
    }

    // DELIVERY FEE
    const delivery = document.getElementById("orderDelivery");

    if (delivery) {
        delivery.textContent =
            checkoutData.deliveryFee.toFixed(2);
    }

    // TOTAL
    const total = document.getElementById("orderTotal");

    if (total) {
        total.textContent =
            "Rs. " + checkoutData.total.toFixed(2);
    }

    // ORDER DATE
    const orderDate = document.getElementById("orderDate");

    if (orderDate) {

        const today = new Date();

        orderDate.textContent = today.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    const paymentMethod = document.getElementById("paymentMethod");

if (paymentMethod) {

    if (checkoutData.paymentMethod === "cod") {
        paymentMethod.textContent = "Cash on Delivery";
    } 
    else if (checkoutData.paymentMethod === "online") {
        paymentMethod.textContent = "Paid through Card";
    }
    else {
        paymentMethod.textContent = "Payment method unavailable";
    }
}

// ORDER NUMBER
const orderNumber = document.getElementById("orderNumber");

if (orderNumber && checkoutData.orderNumber) {
    orderNumber.textContent = checkoutData.orderNumber;
}
    
}


loadOrderDetails();

document.querySelector(".back-btn").addEventListener("click", function () {
    window.location.href = "home.html";
});

goToFileBtn.addEventListener("click", () => {
    window.location.href = "prescription.html";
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