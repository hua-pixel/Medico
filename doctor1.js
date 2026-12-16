// ======================================
// MEDICO - DOCTOR NAVIGATION
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    const doctor1Button = document.querySelector(
        ".doctor-card:first-child .doctor-arrow"
    );

    const appointmentCard = document.getElementById(
        "upcomingAppointmentCard"
    );


    // Doctor Navigation

    if (doctor1Button) {

        doctor1Button.addEventListener("click", () => {

            window.location.href = "doctor2.html";

        });

    }


    // Upcoming Appointment Card Navigation

    if (appointmentCard) {

        appointmentCard.addEventListener("click", () => {

            window.location.href = "summary.html";

        });

    }

});

// ======================================
// BACK BUTTON - HOME NAVIGATION
// ======================================

const backButton = document.querySelector(".back-btn");

if (backButton) {

    backButton.addEventListener("click", () => {

        window.location.href = "home.html";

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

    // Doctor Appointment Navigation

const doctorArrow = document.querySelector('.doctor-info');

doctorArrow.addEventListener('click', () => {
    window.location.href = 'appointment.html';
});

// ======================================
// UPCOMING APPOINTMENT DISPLAY
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    const emptyState = document.getElementById("emptyAppointmentState");
    const appointmentCard = document.getElementById("upcomingAppointmentCard");
    const upcomingSection = document.querySelector(".upcoming-section");
const healthSection = document.querySelector(".health-checkup-section");
const specialitySection = document.querySelector(".speciality-section");
const topDoctorsSection = document.querySelector(".top-doctors-section");

    // Get currently logged-in user
const currentUser = JSON.parse(
    sessionStorage.getItem("medicoCurrentUser") || "null"
);

// Create a separate appointment key for each user
const appointmentKey = currentUser?.email
    ? "medicoAppointment_" +
      encodeURIComponent(currentUser.email.toLowerCase())
    : null;

// Get this user's appointment
const savedAppointment = appointmentKey
    ? localStorage.getItem(appointmentKey)
    : null;

if (!savedAppointment) return;

const appointment = JSON.parse(savedAppointment);
    // Hide Empty State

    emptyState.hidden = true;

    // Show Appointment Card

    appointmentCard.hidden = false;

    appointmentCard.innerHTML = `
    
        <div class="upcoming-doctor-info">

            <img 
                src="assets/Ellipse 37.jpg"
                alt="Dr. Aisha Hamid"
                class="upcoming-doctor-image"
            >

            <div class="upcoming-doctor-details">

                <h3></h3>

                <p class="upcoming-speciality"></p>

                <span class="upcoming-status"></span>

            </div>

        </div>

        <div class="upcoming-appointment-details">

            <div class="upcoming-detail-row">
                <span>Appointment Date</span>
                <strong class="upcoming-date"></strong>
            </div>

            <div class="upcoming-detail-row">
                <span>Appointment Time</span>
                <strong class="upcoming-time"></strong>
            </div>

            <div class="upcoming-detail-row">
                <span>Session Type</span>
                <strong class="upcoming-session"></strong>
            </div>

        </div>

    `;

    // Insert Appointment Information

    appointmentCard.querySelector("h3").textContent =
        appointment.doctorName;

    appointmentCard.querySelector(".upcoming-speciality").textContent =
        appointment.speciality;

    appointmentCard.querySelector(".upcoming-status").textContent =
        appointment.status;

    appointmentCard.querySelector(".upcoming-date").textContent =
        appointment.date;

    appointmentCard.querySelector(".upcoming-time").textContent =
        appointment.time;

    appointmentCard.querySelector(".upcoming-session").textContent =
        appointment.session;

        
// ======================================
// ADJUST FOLLOWING SECTIONS
// ======================================

// Original empty-state height
const originalHeight =
    upcomingSection.querySelector("h2").offsetHeight +
    12 +
    58;

// Wait until appointment card renders
requestAnimationFrame(() => {

    const newHeight = upcomingSection.offsetHeight;

    const extraHeight = newHeight - originalHeight;

    if (extraHeight <= 0) return;

    // Move Health Checkup
const isTablet = window.matchMedia(
    "(min-width: 768px) and (max-width: 1199px)"
).matches;

const healthBase = isTablet ? 336 : 299;

const healthTop = healthBase + extraHeight;

healthSection.style.top = `${healthTop}px`;

// Maintain 24px gap after Health Checkup
const specialityTop =
    healthTop + healthSection.offsetHeight + 24;

specialitySection.style.top = `${specialityTop}px`;

// Maintain 24px gap after Speciality
const topDoctorsTop =
    specialityTop + specialitySection.offsetHeight + 24;

topDoctorsSection.style.top = `${topDoctorsTop}px`;

    });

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