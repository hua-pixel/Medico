// =========================
// WELCOME SCREEN NAVIGATION
// =========================

const loginButton = document.getElementById("loginButton");
const registerButton = document.getElementById("registerButton");

const welcomeScreen = document.querySelector(".welcome-screen");

let isNavigating = false;


// Navigation Function

function navigateTo(button, destination, pressedColor, normalColor) {

    if (isNavigating) return;

    isNavigating = true;

    // Pressed State

    button.style.backgroundColor = pressedColor;

    button.style.color = "#FFFFFF";

    button.style.borderColor = pressedColor;


    // Return to Normal Colour After 150ms

    setTimeout(() => {

        button.style.backgroundColor = normalColor;

        button.style.color = button.classList.contains("login-button")
            ? "#FFFFFF"
            : "#00A5CF";

        button.style.borderColor = button.classList.contains("login-button")
            ? "transparent"
            : "#00A5CF";


        // Screen Dissolve

        welcomeScreen.classList.add("is-dissolving");


        // Navigate After 150ms

        setTimeout(() => {

            window.location.href = destination;

        }, 150);

    }, 150);

}


// Login Button

loginButton.addEventListener("click", () => {

    navigateTo(
        loginButton,
        "login.html",
        "#004E64",
        "#00A5CF"
    );

});


// Register Button

registerButton.addEventListener("click", () => {

    navigateTo(
        registerButton,
        "register.html",
        "#00A5CF",
        "#FFFFFF"
    );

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