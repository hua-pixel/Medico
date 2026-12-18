/* =========================
ELEMENTS
========================= */

const uploadBox = document.querySelector(".upload-box");

const uploadSheet = document.getElementById("upload-sheet");
const uploadBackdrop = document.getElementById("upload-backdrop");

const takePhotoButton = document.getElementById("take-photo");
const chooseGalleryButton = document.getElementById("choose-gallery");
const selectSavedButton = document.getElementById("select-saved");

const locationInput = document.querySelector(".search-input");
const searchSuggestions = document.getElementById("search-suggestions");

const checkAvailabilityButton = document.getElementById("check-availability");

/* =========================
OPEN BOTTOM SHEET
========================= */

function openUploadSheet() {
uploadSheet.classList.add("active");
uploadBackdrop.classList.add("active");
}

/* =========================
CLOSE BOTTOM SHEET
========================= */

function closeUploadSheet() {
uploadSheet.classList.remove("active");
uploadBackdrop.classList.remove("active");
}

/* Upload Box Click */

uploadBox.addEventListener("click", function () {
openUploadSheet();
});

/* Backdrop Click */

uploadBackdrop.addEventListener("click", function () {
closeUploadSheet();
});

/* Escape Key */

document.addEventListener("keydown", function (event) {
if (event.key === "Escape") {
closeUploadSheet();
}
});

/* =========================
IMAGE PREVIEW
========================= */

const cameraInput = document.getElementById("camera-input");
const galleryInput = document.getElementById("gallery-input");

let uploadedImageURL = null;

function displayUploadedImage(imageURL) {

    uploadBox.innerHTML = `
        <img src="${imageURL}"
             class="uploaded-image"
             alt="Uploaded prescription">
    `;

    closeUploadSheet();
}

/* =========================
CAMERA
========================= */

takePhotoButton.addEventListener("click", function (event) {

    event.stopPropagation();
    cameraInput.click();

});

/* =========================
GALLERY
========================= */

chooseGalleryButton.addEventListener("click", function (event) {

    event.stopPropagation();
    galleryInput.click();

});

/* =========================
HANDLE SELECTED IMAGE
========================= */

function handleImageSelection(event) {

    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        return;
    }

    if (uploadedImageURL) {
        URL.revokeObjectURL(uploadedImageURL);
    }

    uploadedImageURL = URL.createObjectURL(file);

    displayUploadedImage(uploadedImageURL);

    event.target.value = "";

}

cameraInput.addEventListener("change", handleImageSelection);
galleryInput.addEventListener("change", handleImageSelection);


/* =========================
SELECT FROM SAVED
========================= */

selectSavedButton.addEventListener("click", function (event) {

    event.stopPropagation();

    displayUploadedImage("assets/p.jpg");

});

/* =========================
DEMO IMAGE UPLOAD
========================= */

function uploadDemoImage() {

const imageURL = "assets/p.jpg";

displayUploadedImage(imageURL);

}

/* Take Photo */

takePhotoButton.addEventListener("click", function () {
uploadDemoImage();
});

/* Choose from Gallery */

chooseGalleryButton.addEventListener("click", function () {
uploadDemoImage();
});

/* Select from Saved */

selectSavedButton.addEventListener("click", function () {
uploadDemoImage();
});

/* =========================
INITIAL SETUP
========================= */

closeUploadSheet();

/* =========================
LOCATION SEARCH
========================= */

const locations = [
"Ragama",
"Rajagiriya",
"Ratmalana",
"Rawathawatta",
"Rattanapitiya",
"Rukmalgama"
];

/* Show Location Suggestions */

locationInput.addEventListener("input", function () {

const searchValue = locationInput.value.trim().toLowerCase();

searchSuggestions.innerHTML = "";

// Hide availability button when editing location
checkAvailabilityButton.classList.remove("active");

if (searchValue.length === 0) {
    searchSuggestions.style.display = "none";
    return;
}

const filteredLocations = locations.filter(location =>
    location.toLowerCase().startsWith(searchValue)
);

if (filteredLocations.length === 0) {
    searchSuggestions.style.display = "none";
    return;
}

filteredLocations.forEach(location => {

    const option = document.createElement("button");

    option.type = "button";
    option.classList.add("location-option");
    option.textContent = location;

    option.addEventListener("click", function () {

        locationInput.value = location;

        searchSuggestions.style.display = "none";

        // Show Check Availability Button
        checkAvailabilityButton.classList.add("active");

    });

    searchSuggestions.appendChild(option);

});

searchSuggestions.style.display = "block";

});

/* CHECK AVAILABILITY */

checkAvailabilityButton.addEventListener("click", function () {

    // Check prescription image upload FIRST
    const uploadedImage = uploadBox.querySelector(".uploaded-image");

    if (!uploadedImage) {

        cartToast.textContent = "Please upload a prescription first";
        cartToast.classList.add("show");

        clearTimeout(cartToastTimer);

        cartToastTimer = setTimeout(function () {
            cartToast.classList.remove("show");
        }, 2000);

        return;
    }

    // Continue only if image is uploaded

    uploadBox.classList.add("checking");

    locationInput.disabled = true;
    searchSuggestions.style.display = "none";

    checkAvailabilityButton.textContent = "Checking Availability...";
    checkAvailabilityButton.classList.add("loading");
    checkAvailabilityButton.disabled = true;


    // Show pharmacy results after 2 seconds

    setTimeout(function () {

        checkAvailabilityButton.textContent = "3 Stores Found";

        checkAvailabilityButton.classList.remove("loading");
        checkAvailabilityButton.classList.add("found");

        document.getElementById("pharmacy-results").classList.add("active");

    }, 2000);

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


    // Pharmacy Details Screen Elements

const pharmacyResults = document.getElementById("pharmacy-results");
const pharmacyDetailContent = document.getElementById("pharmacy-detail-content");

const viewButtons = document.querySelectorAll(".view-button");

// Open Pharmacy Details

viewButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedPharmacy = button.dataset.pharmacy;

        console.log("Selected Pharmacy:", selectedPharmacy);

        // Hide Prescription Screen Elements
uploadBox.style.display = "none";
document.querySelector(".search-bar").style.display = "none";

checkAvailabilityButton.style.display = "none";
searchSuggestions.style.display = "none";
pharmacyResults.style.display = "none";

// Show Pharmacy Details
pharmacyDetailContent.hidden = false;

    });

});

// =========================
// FAVOURITE HEART + TOAST
// =========================

const favouriteToast = document.getElementById("favouriteToast");
let toastTimer;

document.querySelectorAll(".favorite-button").forEach(button => {

    button.addEventListener("click", function () {

        const heart = this.querySelector("img");

        this.classList.toggle("liked");

        const isLiked = this.classList.contains("liked");

        // Change heart image
        heart.src = isLiked
            ? "assets/heart-filled.svg"
            : "assets/heart.svg";

        // Update accessibility label
        this.setAttribute(
            "aria-label",
            isLiked ? "Remove from favourites" : "Add to favourites"
        );

        // Show toast
        favouriteToast.textContent = isLiked
            ? "Added to favourites ❤️"
            : "Removed from favourites";

        favouriteToast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            favouriteToast.classList.remove("show");
        }, 2000);

    });

});

/* =========================
   ADD TO CART BUTTON
========================= */

const addToCartButton = document.querySelector(".add-to-cart-btn");
const checkoutButton = document.querySelector(".checkout-btn");


/* Create Cart Toast */

const cartToast = document.createElement("div");

cartToast.classList.add("cart-toast");
cartToast.textContent = "Added to Cart";

document.body.appendChild(cartToast);


let cartToastTimer;
let cartButtonTimer;

addToCartButton.addEventListener("click", function () {

    // Change button to blue
    addToCartButton.classList.add("added");

    // Show popup
    cartToast.classList.add("show");

    clearTimeout(cartToastTimer);
    clearTimeout(cartButtonTimer);

    // Hide popup after 2 seconds
    cartToastTimer = setTimeout(function () {
        cartToast.classList.remove("show");
    }, 2000);

    // Return button to original state
    cartButtonTimer = setTimeout(function () {
        addToCartButton.classList.remove("added");
    }, 1500);

});

/* =========================
   SAVE CHECKOUT DETAILS
========================= */

function saveCheckoutDetails() {

    const medicines = [];

    medicineList.querySelectorAll(".medicine-card").forEach(function(card) {

        const name = card.querySelector(".medicine-info h3").textContent.trim();

        const priceText = card.querySelector(".medicine-price").textContent;

        const price = Number(
    priceText
        .replace(/Rs\.?/i, "")
        .replace(/,/g, "")
        .trim()
);
console.log("CHECKOUT PRICE:", priceText, "=>", price);

        const quantity = Number(
            card.querySelector(".quantity").textContent
        );
        console.log("MEDICINE:", name, "PRICE:", price, "QUANTITY:", quantity);

        medicines.push({
            name: name,
            price: price,
            quantity: quantity
        });

    });

    const subtotal = medicines.reduce(function(total, medicine) {

        return total + medicine.price * medicine.quantity;

    }, 0);

    const checkoutData = {

        pharmacyName: "Lanka Pharmacy",

        medicines: medicines,

        subtotal: subtotal,

        deliveryFee: 350,

        total: subtotal + 350

    };

    sessionStorage.setItem(
        "medicoCheckoutDraft",
        JSON.stringify(checkoutData)
    );

}

/* =========================
   GO TO CHECKOUT BUTTON
========================= */

checkoutButton.addEventListener("click", function () {

    // Save actual medicine details
    saveCheckoutDetails();

    // Prevent multiple clicks
    checkoutButton.disabled = true;

    // Dark blue pressed state
    checkoutButton.classList.add("pressed");

    // Return to normal and navigate
    setTimeout(function () {

        checkoutButton.classList.remove("pressed");

        setTimeout(function () {
            window.location.href = "checkout.html";
        }, 150);

    }, 200);

});

/* =========================
   MEDICINE QUANTITY & DELETE
========================= */

const medicineList = document.getElementById("medicine-list");
const subtotalAmount = document.querySelector(".subtotal-amount");

let deletedMedicines = [];


/* UPDATE SUBTOTAL */

function updateSubtotal() {

    let subtotal = 0;

    medicineList.querySelectorAll(".medicine-card").forEach(function(card) {

        const priceText = card.querySelector(".medicine-price").textContent;

        const price = Number(
            priceText
                .replace(/Rs\.?/i, "")
                .replace(/,/g, "")
                .trim()
        );

        const quantity = Number(card.querySelector(".quantity").textContent);

        subtotal += price * quantity;

    });

    subtotalAmount.textContent = "Rs. " + subtotal.toLocaleString("en-US");

}


/* =========================
   MEDICINE BUTTON EVENTS
========================= */

medicineList.addEventListener("click", function(event) {

    const card = event.target.closest(".medicine-card");

    if (!card) return;



    const quantityElement = card.querySelector(".quantity");


    /* INCREASE QUANTITY */

if (event.target.closest(".quantity-plus")) {

    let quantity = Number(quantityElement.textContent);

    if (quantity < 4) {
        quantity++;
        quantityElement.textContent = quantity;
    }

    // Turn number red at maximum quantity
    if (quantity === 4) {
        quantityElement.style.color = "#FF0000";
    } else {
        quantityElement.style.color = "";
    }

    updateSubtotal();

    return;
}


    /* DECREASE QUANTITY */

    /* DECREASE QUANTITY */

if (event.target.closest(".quantity-minus")) {

    let quantity = Number(quantityElement.textContent);

    if (quantity > 1) {

        quantity--;

        quantityElement.textContent = quantity;

    }

    // Reset color when below maximum
    if (quantity < 4) {
        quantityElement.style.color = "#000000";
    }

    updateSubtotal();

    return;
}


    /* DELETE MEDICINE */

    if (event.target.closest(".delete-medicine")) {

        const medicineIndex = [...medicineList.children].indexOf(card);

        deletedMedicines.push({
            element: card.cloneNode(true),
            index: medicineIndex
        });

        card.remove();

        updateSubtotal();

        renderDeletedMedicines();

        return;
    }

});


/* INITIAL SUBTOTAL */

updateSubtotal();


/* =========================
   RESTORE DELETED MEDICINES
========================= */

const restoreButton = document.querySelector(".restore-button");
const restorePopup = document.getElementById("restore-popup");
const closeRestore = document.getElementById("close-restore");
const deletedMedicineList = document.getElementById("deleted-medicine-list");


/* DISPLAY DELETED MEDICINES */

function renderDeletedMedicines() {

    deletedMedicineList.innerHTML = "";

    if (deletedMedicines.length === 0) {

        deletedMedicineList.innerHTML = `
            <div class="empty-restore">
                <img src="assets/restore.svg" alt="">
                <p>No deleted medicines</p>
                <span>Deleted medicines will appear here.</span>
            </div>
        `;

        return;
    }

    deletedMedicines.forEach(function(item, index) {

        const medicineName =
            item.element.querySelector(".medicine-info h3").textContent;

        const medicinePrice =
            item.element.querySelector(".medicine-price").textContent;

        const medicineItem = document.createElement("div");

        medicineItem.classList.add("deleted-medicine-item");

        medicineItem.innerHTML = `
            <div>
                <p>${medicineName}</p>
                <span>${medicinePrice}</span>
            </div>

            <button type="button" class="individual-restore" data-index="${index}">
                Restore
            </button>
        `;

        deletedMedicineList.appendChild(medicineItem);

    });

}


/* OPEN RESTORE POPUP */

restoreButton.addEventListener("click", function(event) {

    event.preventDefault();

    renderDeletedMedicines();

    restorePopup.classList.add("active");

});


/* CLOSE RESTORE POPUP */

closeRestore.addEventListener("click", function() {

    restorePopup.classList.remove("active");

});


/* RESTORE INDIVIDUAL MEDICINE */

deletedMedicineList.addEventListener("click", function(event) {

    const button = event.target.closest(".individual-restore");

    if (!button) return;

    const index = Number(button.dataset.index);

    const item = deletedMedicines[index];

    if (!item) return;

    const restoredCard = item.element.cloneNode(true);

    const existingCards = [...medicineList.children];

    const referenceCard = existingCards[item.index];

    if (referenceCard) {

        medicineList.insertBefore(restoredCard, referenceCard);

    } else {

        medicineList.appendChild(restoredCard);

    }

    deletedMedicines.splice(index, 1);

    renderDeletedMedicines();

    updateSubtotal();

});

// =========================
// BACK BUTTON - HOME
// =========================

const backButton = document.querySelector(".back-btn");

backButton.addEventListener("click", function () {
    window.location.href = "home.html";
});

// =========================
// CALL BUTTON DEMO
// =========================

const callButton = document.querySelector(".call-button");

callButton.addEventListener("click", function () {

    this.classList.add("pressed");

    setTimeout(() => {
        this.classList.remove("pressed");

        alert("Calling Lanka Pharmacy...\n\nDemo call only.");
    }, 200);

});

// =========================
// WHATSAPP BUTTON DEMO
// =========================

const whatsappButton = document.querySelector(".whatsapp-button");

whatsappButton.addEventListener("click", function () {

    this.classList.add("pressed");

    setTimeout(() => {
        this.classList.remove("pressed");

        alert("Opening WhatsApp...\n\nDemo message to Lanka Pharmacy.");
    }, 200);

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