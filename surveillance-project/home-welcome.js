"use strict";

const welcomePopup = document.querySelector(".home-welcome-popup");
const welcomePopupSeenKey = "cart211.homeWelcomeSeen";

if (!(welcomePopup instanceof HTMLDialogElement)) {
    throw new Error("Home welcome dialog is missing.");
}

if (sessionStorage.getItem(welcomePopupSeenKey) !== "true") {
    welcomePopup.show();
    sessionStorage.setItem(welcomePopupSeenKey, "true");
}
