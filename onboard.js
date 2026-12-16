const featureImage = document.getElementById("feature-image");
const featureHeading = document.getElementById("feature-heading");
const featureDescription = document.getElementById("feature-description");
const nextButton = document.querySelector(".next-button");
const skipButton = document.querySelector(".skip-button");
const progressCircles = document.querySelectorAll(".progress-circle");
// Onboarding screen content

const onboardingData = [

    {
        image: "assets/f1.svg",
        heading: "Medical Delivery",
        description: "Fast, reliable pharmacy delivery whenever and wherever you need it."
    },

    {
        image: "assets/f2.svg",
        heading: "Doctor Channelling",
        description: "Book appointments with top specialists and channel doctors near you without waiting in long queues."
    },

    {
        image: "assets/f3.svg",
        heading: "Emergency Contact",
        description: "Get instant 24/7 access to nearby emergency services and hospital helplines in one tap."
    }

];

// Current onboarding screen

let currentScreen = 0;


function showScreen(index) {

    featureImage.src = onboardingData[index].image;

    featureHeading.textContent = onboardingData[index].heading;

    featureDescription.textContent = onboardingData[index].description;


    // Update heading position

    featureHeading.classList.remove("screen-2", "screen-3");

    if (index === 1) {
        featureHeading.classList.add("screen-2");
    }

    if (index === 2) {
        featureHeading.classList.add("screen-3");
    }
    featureDescription.classList.remove("screen-2", "screen-3");

if (index === 1) {
    featureDescription.classList.add("screen-2");
}

if (index === 2) {
    featureDescription.classList.add("screen-3");
}


    // Update progress indicators

    progressCircles.forEach((circle, i) => {

        circle.classList.toggle("active", i === index);

        circle.classList.toggle("completed", i < index);

    });

}

// Next button interaction

let isAnimating = false;

nextButton.addEventListener("click", () => {

    if (isAnimating) return;

    isAnimating = true;

    // Press colour
    nextButton.style.backgroundColor = "#004E64";

    setTimeout(() => {

        // Return to original colour
        nextButton.style.backgroundColor = "#00A5CF";

    }, 150);


    setTimeout(() => {

        // Start dissolve
        const featureScreen = document.querySelector(".feature-screen");

        featureScreen.classList.add("is-fading");

        setTimeout(() => {

            if (currentScreen < onboardingData.length - 1) {

                currentScreen++;

                showScreen(currentScreen);

                featureScreen.classList.remove("is-fading");

                isAnimating = false;

            } else {

                window.location.href = "welcome.html";

            }

        }, 300);

    }, 300);

});

// Skip button interaction

skipButton.addEventListener("click", () => {

    if (isAnimating) return;

    isAnimating = true;

    skipButton.style.backgroundColor = "#00A5CF";
skipButton.style.color = "#FFFFFF";
    setTimeout(() => {

        // Return to original colour
        skipButton.style.backgroundColor = "#FFFFFF";
skipButton.style.color = "#00A5CF";

    }, 150);
    setTimeout(() => {

        // Start dissolve
        const featureScreen = document.querySelector(".feature-screen");

        featureScreen.classList.add("is-fading");

        setTimeout(() => {

            window.location.href = "welcome.html";

        }, 300);

    }, 300);

});


// Load the first onboarding screen

showScreen(currentScreen);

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