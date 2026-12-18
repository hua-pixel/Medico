// ==========================================
// MEDICO - HOME SCREEN INTERACTIONS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log(
        "HOME RECEIVED USER:",
        sessionStorage.getItem("medicoCurrentUser")
    );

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
    // SEARCH FUNCTIONALITY
    // ======================================

    const searchInput = document.querySelector(".search-input");

   

    searchInput.addEventListener("input", (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        if (searchTerm.length > 0) {
            console.log("Searching for:", searchTerm);
            // Implement search logic here
        }
    });

    // ======================================
// VOICE SEARCH FUNCTIONALITY
// ======================================

const voiceSearchBtn = document.getElementById("voice-search-btn");

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

if (voiceSearchBtn && searchInput) {

    if (!SpeechRecognition) {

        voiceSearchBtn.disabled = true;
        voiceSearchBtn.title = "Voice search is not supported in this browser";

    } else {

        const recognition = new SpeechRecognition();

        recognition.continuous = false;
        recognition.interimResults = false;

        let isListening = false;
        let audioContext;

        // Language selection
        const speechLanguages = {
            en: "en-US",
            ta: "ta-LK",
            si: "si-LK"
        };

        // Small activation sound
async function playMicBeep() {

    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
        console.warn("Audio is not supported");
        return;
    }

    try {

        if (!audioContext) {
            audioContext = new AudioContextClass();
        }

        if (audioContext.state === "suspended") {
            await audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.type = "sine";
        oscillator.frequency.value = 740;

        gainNode.gain.setValueAtTime(
            0.0001,
            audioContext.currentTime
        );

        gainNode.gain.exponentialRampToValueAtTime(
            0.15,
            audioContext.currentTime + 0.03
        );

        gainNode.gain.exponentialRampToValueAtTime(
            0.0001,
            audioContext.currentTime + 0.15
        );

        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.16);

    } catch (error) {
        console.warn("Beep sound error:", error);
    }
}

        voiceSearchBtn.addEventListener("click", async () => {

    if (isListening) {
        recognition.stop();
        return;
    }

    const selectedLanguage =
        document.documentElement.lang || "en";

    recognition.lang =
        speechLanguages[selectedLanguage] || "en-US";

    await playMicBeep();

    try {
        recognition.start();
    } catch (error) {
        console.warn("Voice search could not start:", error);
    }

});

        // Listening started
        recognition.onstart = () => {

            isListening = true;

            voiceSearchBtn.classList.add("listening");
            voiceSearchBtn.setAttribute("aria-pressed", "true");

            searchInput.parentElement.classList.add("voice-active");

            console.log("Voice search started");

        };

        // Voice recognition result
        recognition.onresult = (event) => {

            const transcript =
                event.results[0][0].transcript;

            searchInput.value = transcript;

            searchInput.dispatchEvent(
                new Event("input", { bubbles: true })
            );

            console.log("Voice input:", transcript);

        };

        // Error handling
        recognition.onerror = (event) => {

            console.warn("Voice search error:", event.error);

            isListening = false;

            voiceSearchBtn.classList.remove("listening");
            voiceSearchBtn.setAttribute("aria-pressed", "false");

            searchInput.parentElement.classList.remove("voice-active");

        };

        // Listening ended
        recognition.onend = () => {

            isListening = false;

            voiceSearchBtn.classList.remove("listening");
            voiceSearchBtn.setAttribute("aria-pressed", "false");

            searchInput.parentElement.classList.remove("voice-active");

            console.log("Voice search ended");

        };

    }

}


   // ======================================
// FEATURE CARDS INTERACTIONS
// ======================================

const featureCards = document.querySelectorAll(".feature-card");

featureCards.forEach((card) => {

    card.addEventListener("click", () => {

        const cardTitle = card.querySelector(".card-title").textContent;
        console.log(`${cardTitle} clicked`);

        // Handle navigation based on card type

        if (card.classList.contains("card-prescription")) {

            // window.location.href = "prescription.html";

        } else if (card.classList.contains("card-doctor")) {

            window.location.href = "doctor1.html";

        } else if (card.classList.contains("card-emergency")) {

            // window.location.href = "emergency.html";

        }

    });

});


    // ======================================
    // ORDER NOW BUTTON
    // ======================================

    const orderNowBtn = document.querySelector(".order-now-btn");

    orderNowBtn.addEventListener("click", () => {
        console.log("Order Now clicked");
        // Navigate to medicine ordering
        // window.location.href = "order-medicine.html";
    });


    // ======================================
    // SEE ALL PHARMACIES BUTTON
    // ======================================

    const seeAllBtn = document.querySelector(".see-all-btn");

    seeAllBtn.addEventListener("click", () => {
        console.log("See All Pharmacies clicked");
        // Navigate to pharmacies list
        // window.location.href = "pharmacies.html";
    });


    // ======================================
    // PHARMACY CARDS INTERACTIONS
    // ======================================

    const pharmacyCards = document.querySelectorAll(".pharmacy-card");

    pharmacyCards.forEach((card) => {
        card.addEventListener("click", () => {
            const pharmacyName = card.querySelector(".pharmacy-name").textContent;
            console.log(`${pharmacyName} clicked`);
            // Navigate to pharmacy details
            // window.location.href = `pharmacy-details.html?name=${encodeURIComponent(pharmacyName)}`;
        });

        // Also handle arrow button specifically
        const arrowBtn = card.querySelector(".pharmacy-arrow");
        arrowBtn.addEventListener("click", (e) => {
            e.stopPropagation(); // Prevent card click event
            const pharmacyName = card.querySelector(".pharmacy-name").textContent;
            console.log(`Arrow clicked for ${pharmacyName}`);
        });
    });


    // ======================================
    // NOTIFICATION BUTTON
    // ======================================

    const notificationBtn = document.querySelector(".notification-btn");

    notificationBtn.addEventListener("click", () => {
        console.log("Notifications clicked");
        // Open notifications panel or navigate to notifications page
        // window.location.href = "notifications.html";
    });
    
    // ======================================
    // SMOOTH SCROLL FOR PHARMACIES SECTION
    // ======================================

    const pharmaciesSection = document.querySelector(".pharmacies-section");
    
    // Optional: Add smooth scrolling behavior for the pharmacies list
    if (pharmaciesSection) {
        pharmaciesSection.style.scrollBehavior = "smooth";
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


    // ======================================
    // ACCESSIBILITY ENHANCEMENTS
    // ======================================

    // Add keyboard navigation for cards
    const clickableElements = document.querySelectorAll(".feature-card, .pharmacy-card, .nav-btn");

    clickableElements.forEach((element) => {
        element.setAttribute("tabindex", "0");
        
        element.addEventListener("keypress", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                element.click();
            }
        });
    });


    // ======================================
    // LOADING ANIMATION (OPTIONAL)
    // ======================================

    // Add a subtle fade-in animation on page load
    const homeScreen = document.querySelector(".home-screen");
    
    if (homeScreen) {
        homeScreen.style.opacity = "0";
        homeScreen.style.transition = "opacity 300ms ease-in";
        
        setTimeout(() => {
            homeScreen.style.opacity = "1";
        }, 50);
    }


    // ======================================
    // CONSOLE LOG FOR DEBUGGING
    // ======================================

    console.log("Home screen loaded successfully");
    console.log("All event listeners attached");

});

// =========================
// LOGIN SUCCESS NOTIFICATION
// =========================

const successBackdrop = document.getElementById("login-success-backdrop");

window.addEventListener("load", function () {

    if (sessionStorage.getItem("loginSuccess") === "true") {

        successBackdrop.classList.add("show");

        sessionStorage.removeItem("loginSuccess");

        // Move Out after 3 seconds
        setTimeout(function () {

            successBackdrop.classList.remove("show");

        }, 3000);

    }

});

// =========================
// MEDICO LANGUAGE SYSTEM
// =========================

const languageToggle = document.getElementById("language-toggle");
const languageLabel = document.getElementById("language-label");
const currentUser = JSON.parse(
    sessionStorage.getItem("medicoCurrentUser") || "null"
);

const firstName = currentUser?.firstName?.trim() || "there";

const translations = {

    en: {
        greeting: `Hello ${firstName}!`,
        greetingSubtitle: "Need something today? We are here to help you!",
        search: "Search",

        prescription: "Upload Prescription",
        prescriptionDesc: "Get your medicines easily.",

        doctor: "Doctor<br>Consult",
        doctorDesc: "Connect with expert doctors.",

        emergency: "Emergency service",
        emergencyDesc: "24/7 Emergency contacts.",

        urgencyTitle: "Need medicines urgently?",
        urgencyText: "Get your medicines from anywhere, anytime.",
        orderNow: "Order Now",

        safetyTitle: "Your Safety matters,",
        safetyText: "All the orders are verified and delivered by trusted partners.",

        nearbyPharmacies: "Nearby Pharmacies",
        seeAll: "See All",
        openNow: "Open Now",

        navHome: "Home",
        navAnalytics: "Analytics",
        navOrders: "Orders",
        navProfile: "Profile"
    },

    ta: {
        greeting: `வணக்கம் ${firstName}!`,
        greetingSubtitle: "இன்று ஏதாவது தேவையா? உங்களுக்கு உதவ நாங்கள் இருக்கிறோம்!",
        search: "தேடுக",

        prescription: "மருந்துச் சீட்டை பதிவேற்றவும்",
        prescriptionDesc: "மருந்துகளை எளிதாகப் பெறுங்கள்.",

        doctor: "மருத்துவர் சந்திப்பு",
        doctorDesc: "நிபுணர்களுடன் ஆலோசிக்கவும்.",

        emergency: "அவசர சேவை",
        emergencyDesc: "24/7 அவசரத் தொடர்புகள்.",

        urgencyTitle: "அவசரமாக மருந்துகள் தேவையா?",
        urgencyText: "எங்கிருந்தும், எந்நேரத்திலும் மருந்துகளைப் பெறுங்கள்.",
        orderNow: "ஆர்டர் செய்யுங்கள்",

        safetyTitle: "உங்கள் பாதுகாப்பு முக்கியம்,",
        safetyText: "சரிபார்க்கப்பட்ட ஆர்டர்கள் நம்பகமாகவும் பாதுகாப்பாகவும் வழங்கப்படும்.",

        nearbyPharmacies: "அருகிலுள்ள மருந்தகங்கள்",
        seeAll: "அனைத்தையும் காண்க",
        openNow: "தற்போது திறந்துள்ளது",

        navHome: "முகப்பு",
        navAnalytics: "புள்ளிவிவரங்கள்",
        navOrders: "ஆர்டர்கள்",
        navProfile: "சுயவிவரம்"
    },

    si: {
        greeting: `ආයුබෝවන් ${firstName}!`,
        greetingSubtitle: "අද ඔබට යමක් අවශ්‍යද? ඔබට උදව් කිරීමට අපි මෙහි සිටිමු!",
        search: "සොයන්න",

       prescription: "වට්ටෝරුව උඩුගත කරන්න",
       prescriptionDesc: "ඖෂධ පහසුවෙන් ලබාගන්න.",

        doctor: "වෛද්‍ය<br>උපදේශනය",
        doctorDesc: "විශේෂඥ වෛද්‍යවරුන් සමඟ සම්බන්ධ වන්න.",

        emergency: "හදිසි සේවාව",
        emergencyDesc: "පැය 24 පුරා හදිසි සම්බන්ධතා.",

        urgencyTitle: "ඖෂධ හදිසියේ අවශ්‍යද?",
        urgencyText: "ඕනෑම තැනකින්, ඕනෑම වේලාවක ඖෂධ ලබාගන්න.",
        orderNow: "දැන් ඇණවුම් කරන්න",

        safetyTitle: "ඔබේ ආරක්ෂාව වැදගත් වේ,",
        safetyText: "සියලුම ඇණවුම් පරීක්ෂා කර විශ්වාසදායකව බෙදා හරිනු ලැබේ.",

        nearbyPharmacies: "අසල ඇති ඔසුසල්",
        seeAll: "සියල්ල බලන්න",
        openNow: "දැන් විවෘතයි",

        navHome: "මුල් පිටුව",
        navAnalytics: "විශ්ලේෂණ",
        navOrders: "ඇණවුම්",
        navProfile: "පැතිකඩ"
    }

};

const languages = [
    { code: "en", label: "E" },
    { code: "ta", label: "த" },
    { code: "si", label: "සි" }
];

let currentLanguageIndex = 0;

function changeLanguage(languageCode) {

    const selectedTranslations = translations[languageCode];

    // Update screen text
    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (selectedTranslations[key]) {
            element.innerHTML = selectedTranslations[key];
        }

    });

    // Update search placeholder
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        const key = element.dataset.i18nPlaceholder;

        if (selectedTranslations[key]) {
            element.placeholder = selectedTranslations[key];
        }

    });

    // Update screen reader labels
    document.querySelectorAll("[data-i18n-aria]").forEach(element => {

        const key = element.dataset.i18nAria;

        if (selectedTranslations[key]) {
            element.setAttribute("aria-label", selectedTranslations[key]);
        }

    });

    document.documentElement.setAttribute(
    "lang",
    languageCode
);

}
// Load English with the current user's name
changeLanguage("en");

languageToggle.addEventListener("click", function () {

    currentLanguageIndex =
        (currentLanguageIndex + 1) % languages.length;

    const selectedLanguage = languages[currentLanguageIndex];

    languageLabel.textContent = selectedLanguage.label;

    languageLabel.classList.toggle(
        "tamil-label",
        selectedLanguage.code === "ta"
    );

    changeLanguage(selectedLanguage.code);

    console.log("Selected language:", selectedLanguage.code);

});

// Feature Card Navigation

const prescriptionCard = document.querySelector(".card-prescription");

prescriptionCard.addEventListener("click", function () {
    window.location.href = "prescription.html";
});

// Emergency Service Navigation
const emergencyCard = document.querySelector(".card-emergency");

if (emergencyCard) {
    emergencyCard.addEventListener("click", () => {
        window.location.href = "emergency.html";
    });
}

// =========================
// BOTTOM NAVIGATION
// =========================

document.querySelectorAll(".bottom-nav .nav-btn").forEach(button => {

    button.addEventListener("click", () => {

        const destination = button.dataset.page;

        if (destination) {
            window.location.href = destination;
        }

    });

});

// =========================
// NOTIFICATION POPUP
// =========================

const notificationBtn = document.getElementById("notification-btn");
const notificationPopup = document.getElementById("notification-popup");
const closeNotification = document.getElementById("close-notification");

if (notificationBtn && notificationPopup && closeNotification) {

    // OPEN / CLOSE ON BELL CLICK
    notificationBtn.addEventListener("click", (event) => {

        event.stopPropagation();

        const isOpen = notificationPopup.classList.toggle("active");

        notificationBtn.setAttribute("aria-expanded", isOpen);

    });


    // CLOSE BUTTON
    closeNotification.addEventListener("click", () => {

        notificationPopup.classList.remove("active");

        notificationBtn.setAttribute("aria-expanded", "false");

    });


    // CLOSE WHEN CLICKING OUTSIDE
    document.addEventListener("click", (event) => {

        if (
            !notificationPopup.contains(event.target) &&
            !notificationBtn.contains(event.target)
        ) {

            notificationPopup.classList.remove("active");

            notificationBtn.setAttribute("aria-expanded", "false");

        }

    });


    // CLOSE WITH ESCAPE KEY
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            notificationPopup.classList.remove("active");

            notificationBtn.setAttribute("aria-expanded", "false");

        }

    });

}

// =========================
// DYNAMIC NOTIFICATION DISPLAY
// =========================

function loadNotifications() {

    const notificationList = document.getElementById(
        "notification-list"
    );

    if (!notificationList) return;


    // Get current logged-in user

    const currentUser = JSON.parse(
        localStorage.getItem("medicoCurrentUser")
    );

    if (!currentUser || !currentUser.email) return;


    // User-specific notification key

    const notificationKey =
        "medicoNotifications_" +
        encodeURIComponent(currentUser.email.toLowerCase());


    // Retrieve notifications

    const notifications = JSON.parse(
        localStorage.getItem(notificationKey)
    ) || [];

    console.log("HOME USER:", currentUser);
    console.log("HOME NOTIFICATION KEY:", notificationKey);
    console.log("HOME NOTIFICATIONS:", notifications);

    // Empty state

    if (notifications.length === 0) {

        notificationList.innerHTML = `
            <p class="empty-notification">
                No notifications yet.
            </p>
        `;

        return;
    }


// Display notifications
notificationList.innerHTML = notifications.map(notification => `

    <a href="${notification.type === "appointment" ? "summary.html" : "#"}"
       class="notification-item">

        <div class="notification-icon">
            ✓
        </div>

        <div class="notification-content">

            <h4>${notification.title}</h4>

            <p>${notification.type === "appointment"
                ? notification.message
                    .replace("Your appointment with ", "")
                    .replace(" has been confirmed.", "")
                : notification.message}</p>

            <small>${notification.details || ""}</small>

        </div>

    </a>

`).join("");

}


// Load notifications when page opens

loadNotifications();