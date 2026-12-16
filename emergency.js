// ==========================================
// MEDICO - EMERGENCY SOS INTERACTIONS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // Emergency contact pressed effect
const emergencyCards = document.querySelectorAll(
    ".emergency-number-card, " +
    ".government-contact-card, " +
    ".private-contact-card"
);

emergencyCards.forEach(card => {
    card.addEventListener("click", (event) => {

        event.preventDefault();

        const destination = card.getAttribute("href");

        card.classList.add("is-pressed");

        setTimeout(() => {

    card.classList.remove("is-pressed");

    setTimeout(() => {
        window.location.href = destination;
    }, 150);

}, 150);

    });
});

    // ======================================
    // BACK BUTTON
    // ======================================

    const backButton = document.querySelector(".back-btn");

    if (backButton) {
        backButton.addEventListener("click", () => {
            window.location.href = "home.html";
        });
    }


// ======================================
// SEARCH TOGGLE
// ======================================

const searchButton = document.querySelector(".emergency-search-btn");
const searchInput = document.querySelector(".emergency-search-input");
const searchWrapper = document.querySelector(".emergency-search-wrapper");

if (searchButton && searchInput && searchWrapper) {

    searchButton.addEventListener("click", () => {

        const isActive = searchWrapper.classList.toggle("active");

        if (isActive) {
            searchInput.focus();
        } else {
            searchInput.value = "";
            searchInput.dispatchEvent(new Event("input"));
        }

    });

}

    // ======================================
    // SEARCH EMERGENCY CONTACTS
    // ======================================

    const contactCards = document.querySelectorAll(
        ".emergency-number-card, " +
        ".government-contact-card, " +
        ".private-contact-card"
    );

    const contactSections = document.querySelectorAll(
        ".important-numbers, " +
        ".government-contacts, " +
        ".private-contacts"
    );

    if (searchInput) {

        searchInput.addEventListener("input", () => {

            const searchValue = searchInput.value
                .trim()
                .toLowerCase();

            contactCards.forEach(card => {

                const contactText = card.textContent.toLowerCase();

                card.hidden = !contactText.includes(searchValue);

            });


            // Hide sections without matching contacts

            contactSections.forEach(section => {

                const visibleCards = section.querySelectorAll(
                    "a:not([hidden])"
                );

                section.hidden = visibleCards.length === 0;

            });

        });

    }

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