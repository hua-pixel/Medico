// ==========================================
// MEDICO - SPLASH & BRAND ANIMATIONS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const splashScreen = document.querySelector(".splash-screen");
    const brandScreen = document.querySelector(".brand-screen");
    const getStarted = document.querySelector("#getStarted");


    // ======================================
    // CHECK EXISTING LOGIN
    // ======================================

    const savedUser = localStorage.getItem("medicoCurrentUser");

    const isLoggedOut =
        localStorage.getItem("medicoLoggedOut") === "true";

    console.log("SPLASH DEBUG:", {
        savedUser,
        isLoggedOut
    });


    // ======================================
    // SCREEN 01 & 02 - SPLASH
    // ======================================

    setTimeout(() => {

        setTimeout(() => {

            setTimeout(() => {

                // Show Screen 03
                brandScreen.style.display = "flex";

                // Register initial state
                void brandScreen.offsetWidth;

                // Trigger animation
                brandScreen.classList.add("animate");

                // Hide previous screen
                splashScreen.style.display = "none";


                // ======================================
                // RETURNING USER / NEW USER ROUTING
                // ======================================

                setTimeout(() => {

                    if (savedUser && !isLoggedOut) {

                        console.log("RETURNING USER");

                        try {

                            const currentUser = JSON.parse(savedUser);

                            sessionStorage.setItem(
                                "medicoCurrentUser",
                                JSON.stringify(currentUser)
                            );

                            window.location.replace("home.html");

                        } catch (error) {

                            console.error("USER DATA ERROR:", error);

                            getStarted.classList.add("show");

                        }

                    } else {

                        console.log("NEW USER");

                        getStarted.classList.add("show");

                    }

                }, 800);

            }, 800);

        }, 100);

    }, 300);


    // ======================================
    // GET STARTED BUTTON INTERACTION
    // ======================================

    getStarted.addEventListener("click", () => {

        getStarted.classList.add("active");

        setTimeout(() => {

            window.location.href = "onboard.html";

        }, 300);

    });

});


// ======================================
// DYNAMIC TIME UPDATE
// ======================================

function updateTime() {

    const timeElements = document.querySelectorAll(".status-time");

    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    timeElements.forEach((timeElement) => {

        timeElement.textContent = `${hours}:${minutes}`;

        timeElement.setAttribute("datetime", `${hours}:${minutes}`);

    });

}


// Initial update
updateTime();


// Update every minute
setInterval(updateTime, 60000);