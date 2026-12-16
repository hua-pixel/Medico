/* =========================
   CART ELEMENTS
========================= */

const medicineList = document.getElementById("medicine-list");
const subtotalAmount = document.querySelector(".subtotal-amount");
const checkoutButton = document.querySelector(".checkout-btn");

/* DELETE POPUP ELEMENTS */
const deleteOverlay = document.getElementById("delete-overlay");
const cancelDelete = document.querySelector(".cancel-delete");
const confirmDelete = document.querySelector(".confirm-delete");

let selectedMedicineCard = null;

/* =========================
   UPDATE SUBTOTAL
========================= */

function updateSubtotal() {

    let subtotal = 0;

    medicineList.querySelectorAll(".medicine-card").forEach(function(card) {

        const checkbox = card.querySelector(".medicine-select");

        // Calculate only selected medicines
        if (!checkbox || !checkbox.checked) return;

        const priceText = card.querySelector(".medicine-price").textContent;

        const price = Number(
            priceText
                .replace(/Rs\.?/i, "")
                .replace(/,/g, "")
                .trim()
        );

        const quantity = Number(card.querySelector(".quantity").textContent);

        subtotal += price * quantity;

    });

    subtotalAmount.textContent = "Rs. " + subtotal.toLocaleString("en-US");

}

/* =========================
   CHECKBOX EVENTS
========================= */

medicineList.addEventListener("change", function(event) {

    if (event.target.classList.contains("medicine-select")) {

        updateSubtotal();

    }

});

/* INITIAL SUBTOTAL */

updateSubtotal();

/* =========================
   QUANTITY CONTROLS
========================= */
const MAX_QUANTITY = 4;

/* CART WARNING TOAST */

const quantityWarning = document.getElementById("quantity-warning");

medicineList.addEventListener("click", function(event) {

    const card = event.target.closest(".medicine-card");

    if (!card) return;

    const quantityElement = card.querySelector(".quantity");

    if (event.target.closest(".quantity-plus")) {

    let quantity = Number(quantityElement.textContent);

    if (quantity >= MAX_QUANTITY) {

        quantityWarning.classList.add("show");
        quantityElement.classList.add("max-reached");

        return;
    }

    quantityElement.textContent = quantity + 1;

    if (quantity + 1 === MAX_QUANTITY) {
        quantityElement.classList.add("max-reached");
    }

    updateSubtotal();

    return;
}

    /* DELETE MEDICINE */

    if (event.target.closest(".delete-medicine")) {

        selectedMedicineCard = card;

        deleteOverlay.classList.add("show");

        return;
    }


    /* DECREASE QUANTITY */

if (event.target.closest(".quantity-minus")) {

    let quantity = Number(quantityElement.textContent);

    if (quantity > 1) {

        quantityElement.textContent = quantity - 1;

        if (quantity - 1 < MAX_QUANTITY) {
            quantityElement.classList.remove("max-reached");
            quantityWarning.classList.remove("show");
        }

        updateSubtotal();
    }

    return;
}

});


/* CANCEL DELETE */

cancelDelete.addEventListener("click", function() {

    deleteOverlay.classList.remove("show");

    selectedMedicineCard = null;

});


confirmDelete.addEventListener("click", function() {

    if (selectedMedicineCard) {

        selectedMedicineCard.remove();

        updateSubtotal();

        // Check remaining medicines
        const remainingMedicines =
            medicineList.querySelectorAll(".medicine-card");

        if (remainingMedicines.length === 0) {
    document.getElementById("empty-cart").classList.add("show");

    document.querySelector(".cart-title").classList.add("hide");
}

        selectedMedicineCard = null;
    }

    deleteOverlay.classList.remove("show");
});

/* BACK TO HOME */

document.querySelector(".back-btn").addEventListener("click", function() {

    window.location.href = "home.html";

});


/* GO TO CHECKOUT */

document.querySelector(".checkout-btn").addEventListener("click", function() {

    window.location.href = "checkout.html";

});

// ======================================
// BOTTOM NAVIGATION
// ======================================

const bottomNav = document.querySelector(".bottom-nav");
const navButtons = document.querySelectorAll(".nav-btn");
const navIndicator = document.querySelector(".nav-indicator");

if (bottomNav && navButtons.length && navIndicator) {

    const currentPage = window.location.pathname.split("/").pop();

    const currentIndex = [...navButtons].findIndex(
        button => button.dataset.page === currentPage
    );

    const previousIndex = Number(
        sessionStorage.getItem("medicoPreviousNavIndex")
    );

    function moveIndicator(index, animate = true) {

        const button = navButtons[index];

        if (!button) return;

        const x = button.offsetLeft +
            (button.offsetWidth - navIndicator.offsetWidth) / 2;

        navIndicator.style.transition = animate
            ? "transform 450ms ease"
            : "none";

        navIndicator.style.transform =
            `translate(${x}px, -50%)`;

        navButtons.forEach((btn, i) => {
            btn.classList.toggle("nav-active", i === index);
        });
    }

    if (currentIndex !== -1) {

        if (
            previousIndex >= 0 &&
            previousIndex < navButtons.length &&
            previousIndex !== currentIndex
        ) {

            moveIndicator(previousIndex, false);

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    moveIndicator(currentIndex, true);
                });
            });

        } else {

            moveIndicator(currentIndex, false);

        }
    }

    navButtons.forEach((button, index) => {

        button.addEventListener("click", () => {

            const destination = button.dataset.page;

            if (destination && destination !== currentPage) {

                sessionStorage.setItem(
                    "medicoPreviousNavIndex",
                    currentIndex
                );

                window.location.href = destination;
            }
        });
    });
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
