const appointmentsTab = document.getElementById("appointments-tab");
const ordersTab = document.getElementById("orders-tab");

const appointmentsPanel = document.getElementById("appointments-panel");
const ordersPanel = document.getElementById("orders-panel");

// =========================
// ACTIVITY FILTER ELEMENTS
// =========================

const activityFilterBtn = document.querySelector(".activity-filter-btn");
const activityFilterPopup = document.getElementById("activity-filter-popup");
const closeActivityFilter = document.getElementById("close-activity-filter");
const resetActivityFilter = document.getElementById("reset-activity-filter");
const applyActivityFilter = document.getElementById("apply-activity-filter");
const activityPeriod = document.querySelector(".activity-period");
const dateFilterOptions = document.querySelectorAll(
    'input[name="activityDateFilter"]'
);

// =========================
// LOAD APPOINTMENT DETAILS
// =========================

function loadAppointmentDetails() {

const currentUser = JSON.parse(
    sessionStorage.getItem("medicoCurrentUser") || "null"
);

console.log("ACTIVITY USER:", currentUser);

if (!currentUser || !currentUser.email) {

    console.log("No logged-in user found");

    appointmentsPanel.innerHTML =
        `<p class="empty-activity">No Appointments Found</p>`;

    return;
}

const appointmentKey =
    "medicoAppointment_" +
    encodeURIComponent(currentUser.email.toLowerCase());

const savedAppointment = localStorage.getItem(appointmentKey);

console.log("ACTIVITY KEY:", appointmentKey);
console.log("ACTIVITY DATA:", savedAppointment);

if (!savedAppointment) {

    appointmentsPanel.innerHTML =
        `<p class="empty-activity">No Appointments Found</p>`;

    return;
}

const appointment = JSON.parse(savedAppointment);

appointmentsPanel.innerHTML = `
    <article class="appointment-card">

        <img src="assets/Ellipse 37.jpg"
             alt="Dr. Aisha Hamid"
             class="doctor-avatar">

        <div class="doctor-details">
            <h3>${appointment.doctorName}</h3>

            <p class="doctor-specialty">
                ${appointment.speciality}
            </p>

            <p class="appointment-date">
                ${appointment.date}
            </p>
        </div>

        <span class="appointment-status">Booked</span>

    </article>
`;

}

// =========================
// LOAD ORDER DETAILS
// =========================

function loadOrderDetails() {

const currentUser = JSON.parse(
    sessionStorage.getItem("medicoCurrentUser") || "null"
);

if (!currentUser || !currentUser.email) {

    ordersPanel.innerHTML =
        `<p class="empty-activity">No Orders Found</p>`;

    return;
}

// User-specific storage key
const ordersKey =
    "medicoOrders_" +
    encodeURIComponent(currentUser.email.toLowerCase());

// Get saved orders
let savedOrders = [];

try {

    savedOrders = JSON.parse(
        localStorage.getItem(ordersKey) || "[]"
    );

} catch (error) {

    console.error("Unable to read saved orders:", error);

}

console.log("ACTIVITY ORDERS:", savedOrders);

// Empty state
if (!Array.isArray(savedOrders) || savedOrders.length === 0) {

    ordersPanel.innerHTML =
        `<p class="empty-activity">No Orders Found</p>`;

    return;
}

// Latest order first
const latestOrders = [...savedOrders].reverse();

// Clear previous content
ordersPanel.innerHTML = "";

latestOrders.forEach(order => {

    // Create order card
    const orderCard = document.createElement("article");

    orderCard.className = "order-card";

    // Pharmacy icon
    const pharmacyIcon = document.createElement("img");

    pharmacyIcon.src = "assets/parma.svg";
    pharmacyIcon.alt = "Pharmacy";
    pharmacyIcon.className = "pharmacy-logo";

    // Pharmacy details
    const pharmacyDetails = document.createElement("div");

    pharmacyDetails.className = "pharmacy-details";

    const pharmacyName = document.createElement("h3");

    pharmacyName.textContent =
        order.pharmacyName || "Pharmacy";

    const orderNumber = document.createElement("p");

    orderNumber.className = "order-number";

    orderNumber.textContent =
        "Order No. " + (order.orderNumber || "Unavailable");

    const orderDate = document.createElement("p");

    orderDate.className = "order-date";

    if (order.orderDate) {

        const date = new Date(order.orderDate);

        orderDate.textContent = !isNaN(date.getTime())
            ? date.toLocaleDateString("en-GB", {
                weekday: "long",
                day: "2-digit",
                month: "long",
                year: "numeric"
            })
            : "Date unavailable";

    } else {

        orderDate.textContent = "Date unavailable";

    }

    // Order status
    const orderStatus = document.createElement("span");

    orderStatus.className = "order-status";
    orderStatus.textContent = "Confirmed";

    // Add elements
    pharmacyDetails.appendChild(pharmacyName);
    pharmacyDetails.appendChild(orderNumber);
    pharmacyDetails.appendChild(orderDate);

    orderCard.appendChild(pharmacyIcon);
    orderCard.appendChild(pharmacyDetails);
    orderCard.appendChild(orderStatus);

    ordersPanel.appendChild(orderCard);

});

}

// =========================
// TAB SWITCHING
// =========================

function switchActivityTab(selectedTab) {

appointmentsTab.classList.remove("active");
ordersTab.classList.remove("active");

appointmentsTab.setAttribute("aria-selected", "false");
ordersTab.setAttribute("aria-selected", "false");

appointmentsPanel.hidden = true;
ordersPanel.hidden = true;

appointmentsPanel.classList.remove("active", "slide-left");
ordersPanel.classList.remove("active", "slide-right");

if (selectedTab === "appointments") {

    appointmentsTab.classList.add("active");

    appointmentsTab.setAttribute("aria-selected", "true");

    appointmentsPanel.hidden = false;

    appointmentsPanel.classList.add("active", "slide-left");

} else {

    ordersTab.classList.add("active");

    ordersTab.setAttribute("aria-selected", "true");

    ordersPanel.hidden = false;

    ordersPanel.classList.add("active", "slide-right");

}

}

// =========================
// TAB CLICK EVENTS
// =========================

appointmentsTab.addEventListener("click", () => {

switchActivityTab("appointments");

});

ordersTab.addEventListener("click", () => {

switchActivityTab("orders");

});

// =========================
// INITIAL LOAD
// =========================

loadAppointmentDetails();

loadOrderDetails();

// =========================
// ACTIVITY FILTER POPUP
// =========================

// OPEN FILTER

activityFilterBtn.addEventListener("click", function () {

    activityFilterPopup.classList.add("active");

});


// CLOSE FILTER

closeActivityFilter.addEventListener("click", function () {

    activityFilterPopup.classList.remove("active");

});


// CLOSE WHEN CLICKING OUTSIDE

document.addEventListener("click", function (event) {

    if (
        activityFilterPopup.classList.contains("active") &&
        !activityFilterPopup.contains(event.target) &&
        !activityFilterBtn.contains(event.target)
    ) {

        activityFilterPopup.classList.remove("active");

    }

});


// RESET FILTER

resetActivityFilter.addEventListener("click", function () {

    document.querySelector(
        'input[name="activityDateFilter"][value="week"]'
    ).checked = true;

});


// APPLY FILTER

applyActivityFilter.addEventListener("click", function () {

    const selectedFilter = document.querySelector(
        'input[name="activityDateFilter"]:checked'
    );

    const filterLabels = {
        week: "This week",
        month: "This month",
        "3months": "Last 3 months",
        "6months": "Last 6 months",
        year: "This year",
        all: "All time"
    };

    if (selectedFilter) {

        activityPeriod.textContent =
            filterLabels[selectedFilter.value];

    }

    activityFilterPopup.classList.remove("active");

});

// =========================
// ACTIVITY CARD NAVIGATION
// =========================

document.addEventListener("click", (event) => {

    // Appointment Card
    const appointmentCard = event.target.closest(".appointment-card");

    if (appointmentCard) {
        window.location.href = "summary.html";
        return;
    }

    // Order Card
    const orderCard = event.target.closest(".order-card");

    if (orderCard) {
        window.location.href = "order.html";
    }

});

// =========================
// BACK BUTTON NAVIGATION
// =========================

const backButton = document.querySelector(".back-btn");

if (backButton) {
    backButton.addEventListener("click", () => {
        window.location.href = "home.html";
    });
}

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

        if (previousIndex >= 0 && previousIndex < navButtons.length &&
            previousIndex !== currentIndex) {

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
