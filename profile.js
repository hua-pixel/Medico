// ==========================================
// MEDICO - PROFILE PHOTO FUNCTIONALITY
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // ELEMENTS
    // ======================================

    const profileImage = document.getElementById("profileImage");
    const editProfileBtn = document.getElementById("editProfileBtn");
    const profileAvatar = document.getElementById("profileAvatar");
    const profileImageInput = document.getElementById("profileImageInput");
    const profileOverlay = document.getElementById("profileOverlay");
    const logoutBtn = document.querySelector(".logout-btn");
    logoutBtn.addEventListener("click", () => {

    logoutScreen.classList.add("active");

    localStorage.setItem("medicoLoggedOut", "true");

    localStorage.removeItem("medicoCurrentUser");

    sessionStorage.removeItem("medicoCurrentUser");
    sessionStorage.removeItem("loginSuccess");

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1200);

});
    const logoutScreen = document.getElementById("logoutScreen");
    const takePhotoBtn = document.getElementById("takePhotoBtn");
    const chooseGalleryBtn = document.getElementById("chooseGalleryBtn");
    const removePhotoBtn = document.getElementById("removePhotoBtn");
    const backBtn = document.querySelector(".back-btn");

backBtn.addEventListener("click", () => {
    window.location.href = "home.html";
});

    const defaultProfileImage = "assets/profile.svg";


    // ======================================
    // USER-SPECIFIC PHOTO STORAGE
    // ======================================

    const currentUser = JSON.parse(
        localStorage.getItem("medicoCurrentUser") || "null"
    );

    const photoStorageKey = currentUser?.email
        ? `medicoProfilePhoto_${encodeURIComponent(currentUser.email.toLowerCase())}`
        : "medicoProfilePhoto";


    // ======================================
    // LOAD SAVED PROFILE PHOTO
    // ======================================

    const savedPhoto = localStorage.getItem(photoStorageKey);

    if (savedPhoto) {
        profileImage.src = savedPhoto;
    }


    // ======================================
    // OPEN BOTTOM SHEET
    // ======================================

   profileAvatar.addEventListener("click", () => {

    profileOverlay.classList.add("active");

});


    // ======================================
    // CLOSE BOTTOM SHEET
    // ======================================

    function closePhotoSheet() {

        profileOverlay.classList.remove("active");

        profileImageInput.value = "";

        editProfileBtn.focus();

    }


    // Close when clicking outside the sheet
    profileOverlay.addEventListener("click", (event) => {

        if (event.target === profileOverlay) {
            closePhotoSheet();
        }

    });


    // Close with Escape key
    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            profileOverlay.classList.contains("active")
        ) {
            closePhotoSheet();
        }

    });


    // ======================================
    // TAKE A PICTURE
    // ======================================

    takePhotoBtn.addEventListener("click", () => {

        profileImageInput.setAttribute("capture", "user");

        profileImageInput.click();

    });


    // ======================================
    // CHOOSE FROM GALLERY
    // ======================================

    chooseGalleryBtn.addEventListener("click", () => {

        profileImageInput.removeAttribute("capture");

        profileImageInput.click();

    });


    // ======================================
    // IMAGE SELECTION
    // ======================================

    profileImageInput.addEventListener("change", (event) => {

        const file = event.target.files[0];

        if (!file) return;


        // Check image format
        if (!file.type.startsWith("image/")) {

            alert("Please select a valid image.");

            return;

        }


        // Check image size (5 MB)
        if (file.size > 5 * 1024 * 1024) {

            alert("Please select an image smaller than 5 MB.");

            profileImageInput.value = "";

            return;

        }


        const reader = new FileReader();

        reader.onload = () => {

            try {

                // Save image for current user
                localStorage.setItem(photoStorageKey, reader.result);

                // Update profile picture
                profileImage.src = reader.result;

                closePhotoSheet();

            } catch (error) {

                alert("Unable to save this image. Please choose a smaller image.");

            }

        };

        reader.readAsDataURL(file);

    });


    // ======================================
    // REMOVE PROFILE PHOTO
    // ======================================

    removePhotoBtn.addEventListener("click", () => {

        profileImage.src = defaultProfileImage;

        localStorage.removeItem(photoStorageKey);

        closePhotoSheet();

    });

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
