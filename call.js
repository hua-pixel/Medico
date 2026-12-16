// ==========================================
// MEDICO - CALL AMBULANCE INTERACTIONS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // BACK BUTTON
    // ======================================

    const backButton = document.querySelector(".back-btn");

    if (backButton) {
        backButton.addEventListener("click", () => {
            window.location.href = "emergency.html";
        });
    }


    // ======================================
    // SHARE MY LOCATION
    // ======================================

    const shareLocationBtn = document.querySelector(".share-location-btn");

    if (shareLocationBtn) {

        shareLocationBtn.addEventListener("click", () => {

            if (!navigator.geolocation) {
                alert("Location sharing is not supported by this browser.");
                return;
            }

            shareLocationBtn.disabled = true;
            shareLocationBtn.textContent = "Getting your location...";

            navigator.geolocation.getCurrentPosition(

                (position) => {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    console.log("Latitude:", latitude);
    console.log("Longitude:", longitude);

    shareLocationBtn.textContent = "Location Shared";
    shareLocationBtn.classList.add("location-shared");
    shareLocationBtn.disabled = true;


                (error) => {

                    shareLocationBtn.disabled = false;
                    shareLocationBtn.textContent = "Share My Location";

                    if (error.code === error.PERMISSION_DENIED) {
                        alert("Location permission was denied. Please enable location access.");
                    } else {
                        alert("Unable to get your location. Please try again.");
                    }

                },

                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            }

            );

        });

    }


    // ======================================
    // CALL AMBULANCE - DEMO SIMULATION
    // ======================================

    const callButton = document.querySelector(".call-ambulance-btn");

    if (callButton) {

        callButton.addEventListener("click", () => {

            callButton.disabled = true;

            const originalText = callButton.textContent;

            callButton.innerHTML = `
    <span class="connecting-text">
        Connecting to Suwa Seriya...
    </span>
`;
setTimeout(() => {
    callButton.textContent = "Connected";
    callButton.classList.add("call-connected");

    alert(
        "Demo Call Connected!\n\n" +
        "Suwa Seriya Ambulance Service (1990)\n\n" +
        "This is a demonstration only. No actual call was placed."
    );

    callButton.disabled = false;
    callButton.textContent = OriginalText;
    callButton.classList.remove("call-connected");
}, 2000);

        });

    }


    // ======================================
    // DYNAMIC STATUS BAR TIME
    // ======================================

    function updateTime() {

        const timeElement = document.querySelector(".status-time");

        if (!timeElement) return;

        const now = new Date();

        const hours = String(now.getHours()).padStart(2, "0");

        const minutes = String(now.getMinutes()).padStart(2, "0");

        timeElement.textContent = `${hours}:${minutes}`;

    }

    updateTime();

    setInterval(updateTime, 60000);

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