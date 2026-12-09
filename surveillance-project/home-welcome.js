"use strict";

const welcomePopup = document.querySelector(".home-welcome-popup");

if (!(welcomePopup instanceof HTMLDialogElement)) {
    throw new Error("Home welcome dialog is missing.");
}

welcomePopup.show();
