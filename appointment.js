// Back Button Navigation

document.querySelectorAll('.back-btn, .doctor-back-icon').forEach(button => {

    button.addEventListener('click', () => {
        window.location.href = 'doctor1.html';
    });

});



// Date Selection

const dateCards = document.querySelectorAll('.date-card');

dateCards.forEach(card => {

    card.addEventListener('click', () => {

        if (card.disabled) return;

        dateCards.forEach(item => {
            item.classList.remove('active');
        });

        card.classList.add('active');

    });

});

const timeSlots = document.querySelectorAll('.time-slot');

timeSlots.forEach(slot => {

    slot.addEventListener('click', () => {

        timeSlots.forEach(item => {
            item.classList.remove('active');
        });

        slot.classList.add('active');

    });

});

function getSelectedAppointmentDetails() {

    const selectedDate = document.querySelector(".date-card.active");
    const selectedTime = document.querySelector(".time-slot.active");
    const selectedSession = document.querySelector(".session-option.active .session-label");

    if (!selectedDate || !selectedTime || !selectedSession) {
        return null;
    }

    const day = selectedDate.querySelector("span").textContent.trim();
    const date = selectedDate.querySelector("strong").textContent.trim();

    const month = document.querySelector(".month-navigation h3")
        .textContent.trim();

    const year = 2026;

    const fullDate = new Date(`${month} ${date}, ${year}`);

    const dateISO = [
        fullDate.getFullYear(),
        String(fullDate.getMonth() + 1).padStart(2, "0"),
        String(fullDate.getDate()).padStart(2, "0")
    ].join("-");

    return {
        date: `${day}, ${month} ${date} ${year}`,
        dateISO,
        time: selectedTime.textContent.trim(),
        session: selectedSession.textContent.trim()
    };
}


function showCancelAppointmentPopup() {

    const appointment = getSelectedAppointmentDetails();

    if (!appointment) {
        return;
    }

    const overlay = document.createElement("div");

    overlay.className = "appointment-popup-overlay";

    overlay.innerHTML = `

        <div class="checkout-popup cancel-popup">

            <div class="popup-icon">!</div>

            <h2>Cancel Appointment?</h2>

            <p>
                Are you sure you want to cancel your session
                with <strong>Dr. Aisha Hamid</strong>
                on <strong>${appointment.date}</strong>
                at <strong>${appointment.time}</strong>?
            </p>

            <div class="cancel-popup-actions">

                <button class="yes-cancel-btn">
                    Yes, Cancel
                </button>

                <button class="keep-booking-btn">
                    Keep Booking
                </button>

            </div>

        </div>

    `;

    document.querySelector(".appointment-content").appendChild(overlay);


    // Keep Booking

    overlay.querySelector(".keep-booking-btn").addEventListener("click", function () {

        overlay.remove();

    });


    // Yes, Cancel

overlay.querySelector(".yes-cancel-btn").addEventListener("click", function () {

    window.location.href = "doctor1.html";

});

}

// Cancel Appointment Button

const cancelAppointmentBtn = document.querySelector(".cancel-booking-btn");

cancelAppointmentBtn.addEventListener("click", function () {

    showCancelAppointmentPopup();

});

// BOOKING BUTTON VALIDATION

const confirmBookingBtn = document.querySelector(".confirm-booking-btn");

const sessionOptions = document.querySelectorAll(".session-option");


function validateBooking() {

    const selectedDate = document.querySelector(".date-card.active");

    const selectedTime = document.querySelector(".time-slot.active");

    const selectedSession = document.querySelector(".session-option.active");


    if (selectedDate && selectedTime && selectedSession) {

        confirmBookingBtn.disabled = false;

    } else {

        confirmBookingBtn.disabled = true;

    }

}

sessionOptions.forEach(option => {

    option.addEventListener("click", function () {

        sessionOptions.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        validateBooking();

    });

});

// Date Selection

dateCards.forEach(card => {

    card.addEventListener("click", validateBooking);

});


// Time Selection

timeSlots.forEach(slot => {

    slot.addEventListener("click", validateBooking);

});


// Session Selection

sessionOptions.forEach(option => {

    option.addEventListener("click", validateBooking);

});

// =========================
// BOOKING SUCCESS NOTIFICATION
// =========================
confirmBookingBtn.addEventListener("click", function () {

    if (this.disabled) return;

    const appointmentDetails = getSelectedAppointmentDetails();

    if (!appointmentDetails) return;



    // Get currently logged-in user

    const currentUser = JSON.parse(
        sessionStorage.getItem("medicoCurrentUser") || "null"
    );

    if (!currentUser || !currentUser.email) {

        alert("Please login to book an appointment.");

        window.location.href = "login.html";

        return;

    }


    // Create booking data

    const bookingData = {

    doctorName: "Dr. Aisha Hamid",

    speciality: "Dermatologist",

    date: appointmentDetails.date,

    dateISO: appointmentDetails.dateISO,

    time: appointmentDetails.time,

    session: appointmentDetails.session,

    status: "Upcoming"

};


    // Create user-specific storage key

    const appointmentKey =
        "medicoAppointment_" +
        encodeURIComponent(currentUser.email.toLowerCase());


    // Save appointment for this user

    localStorage.setItem(
        appointmentKey,
        JSON.stringify(bookingData)
    );

    // =========================
// SAVE APPOINTMENT NOTIFICATION
// =========================

const notificationKey =
    "medicoNotifications_" +
    encodeURIComponent(currentUser.email.toLowerCase());


// Get existing notifications

let notifications = JSON.parse(
    localStorage.getItem(notificationKey)
) || [];


// Create new notification

const newNotification = {

    id: Date.now(),

    type: "appointment",

    title: "Appointment Confirmed!",

    message: `Your appointment with ${bookingData.doctorName} has been confirmed.`,

    details: `${bookingData.date} | ${bookingData.time} | ${bookingData.session}`,

    date: new Date().toISOString(),

    read: false

};


// Add newest notification first

notifications.unshift(newNotification);


// Save notifications

localStorage.setItem(
    notificationKey,
    JSON.stringify(notifications)
);

console.log("NOTIFICATION SAVED:", newNotification);
console.log("NOTIFICATION KEY:", notificationKey);
console.log("ALL SAVED NOTIFICATIONS:", localStorage.getItem(notificationKey));
    console.log("BOOKING USER:", currentUser);
console.log("SAVED KEY:", appointmentKey);
console.log("SAVED DATA:", localStorage.getItem(appointmentKey));

    // Show Success Notification

    const bookingOverlay = document.querySelector(
        "#booking-success-backdrop"
    );

    bookingOverlay.classList.add("show");

    setTimeout(() => {

        window.location.href = "summary.html";

    }, 2500);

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

    
// ======================================
// REMINDER TOAST
// ======================================

const reminderToggle = document.getElementById('reminderToggle');
const reminderToast = document.getElementById('reminderToast');

let reminderToastTimer;

reminderToggle.addEventListener('change', () => {

    reminderToast.textContent = reminderToggle.checked
        ? 'Reminder Enabled 🔔'
        : 'Reminder Disabled';

    reminderToast.classList.add('show');

    clearTimeout(reminderToastTimer);

    reminderToastTimer = setTimeout(() => {
        reminderToast.classList.remove('show');
    }, 2000);

});

function getSelectedAppointmentDetails() {

    const selectedDate = document.querySelector(".date-card.active");
    const selectedTime = document.querySelector(".time-slot.active");
    const selectedSession = document.querySelector(".session-option.active .session-label");

    if (!selectedDate || !selectedTime || !selectedSession) {
        return null;
    }

    const day = selectedDate.querySelector("span").textContent.trim();
    const date = selectedDate.querySelector("strong").textContent.trim();

    const month = document.querySelector(".month-navigation h3")
        .textContent.trim();

    const year = 2026;

    const fullDate = new Date(`${month} ${date}, ${year}`);

    if (Number.isNaN(fullDate.getTime())) {
        return null;
    }

    const dateISO = [
        fullDate.getFullYear(),
        String(fullDate.getMonth() + 1).padStart(2, "0"),
        String(fullDate.getDate()).padStart(2, "0")
    ].join("-");

    return {
        date: `${day}, ${date} ${month} ${year}`,
        dateISO,
        time: selectedTime.textContent.trim(),
        session: selectedSession.textContent.trim()
    };
}

// =========================
// MONTH NAVIGATION
// =========================

const currentMonthElement = document.getElementById("currentMonth");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");

let currentMonth = 10; // November (0 = January)
let currentYear = 2026;

function updateMonth() {

    const date = new Date(currentYear, currentMonth);

    currentMonthElement.textContent = date.toLocaleString("en-US", {
        month: "long"
    });

}

prevMonthBtn.addEventListener("click", () => {

    currentMonth--;

    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }

    updateMonth();

});

nextMonthBtn.addEventListener("click", () => {

    currentMonth++;

    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }

    updateMonth();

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