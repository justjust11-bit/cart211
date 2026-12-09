"use strict";

const vowButton = document.querySelector(".vow-button");

if (!(vowButton instanceof HTMLAnchorElement)) {
    throw new Error("The Vow continue link is missing.");
}

if (new URLSearchParams(window.location.search).get("from") === "home") {
    vowButton.href = "home.html";
}
