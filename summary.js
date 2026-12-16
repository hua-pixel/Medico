const calendarToggle = document.getElementById('calendarToggle');
const calendarToast = document.getElementById('calendarToast');

let calendarToastTimer;

calendarToggle.addEventListener('change', () => {

    calendarToast.textContent = calendarToggle.checked
        ? 'Added to Calendar 📅'
        : 'Removed from Calendar';

    calendarToast.classList.add('show');

    clearTimeout(calendarToastTimer);

    calendarToastTimer = setTimeout(() => {
        calendarToast.classList.remove('show');
    }, 2000);

});

// Back Button Navigation

const backButton = document.querySelector('.back-btn');

backButton.addEventListener('click', () => {
    window.location.href = 'doctor1.html';
});

// ======================================
// LOAD SELECTED USER APPOINTMENT DETAILS
// ======================================

const currentUser = JSON.parse(
    sessionStorage.getItem("medicoCurrentUser") || "null"
);

const appointmentKey = currentUser?.email
    ? "medicoAppointment_" +
      encodeURIComponent(currentUser.email.toLowerCase())
    : null;

const savedAppointment = appointmentKey
    ? localStorage.getItem(appointmentKey)
    : null;

if (savedAppointment) {

    const appointment = JSON.parse(savedAppointment);

    document.querySelector(".date-detail .detail-value").textContent =
        appointment.date;

    document.querySelector(".time-detail .detail-value").textContent =
        appointment.time;

    document.querySelector(".session-detail .detail-value").textContent =
        appointment.session;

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