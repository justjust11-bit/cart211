/**
 * retail therapy account balance
 */
"use strict";

let storageKey = "cart211-main-account-balance";
const previousStartingBalances = [8122, 4583];
let balanceDisplays = [];
let negativeBalanceMessage;
let buttonPressed = false;
let selectedButton;
// array for messages that appear after you buy something.
let messages = [
    "Thank you for your purchase! Maybe one more?",
    "Your life will change for the better!",
    "Thank you! But really, you should thank yourself!",
    "Great decision! Now another for your mother?",
    "Your new life is on the way! Buy more for guaranteed satisfaction",
    "Buy another for the price of two divided by one!",
    "You have amazing taste! What else do you love?"

];
let balance;

function setup() {
    noCanvas();
    noLoop();

    balanceDisplays = selectAll("[data-account-balance]");
    negativeBalanceMessage = select("#negative-balance-message");
    // read the starting amount from the HTML
    let startingBalance = Number(balanceDisplays[0].attribute("data-starting-balance"));
    let savedBalance = getItem(storageKey);

    if (savedBalance === null || savedBalance === undefined || previousStartingBalances.includes(Number(savedBalance))) {
        balance = Number(startingBalance);
        storeItem(storageKey, balance);
    }
    else {
        balance = Number(savedBalance);
    }

    updateBalance();

    let buttons = selectAll(".instabuy-button");
    for (let button of buttons) {
        button.mousePressed(function () {
            selectedButton = button;
            buttonPressed = true;
            redraw();
        });
    }
}

function draw() {
    if (buttonPressed === true) {
        buyItem(selectedButton);
        buttonPressed = false;
    }
}

function updateBalance() {
    //money with a dollar sign
    let formattedBalance = balance + "$";

    for (let display of balanceDisplays) {
        display.html(formattedBalance);
    }

    if (negativeBalanceMessage !== null) {
        if (balance < 0) {
            negativeBalanceMessage.show();
        }
        else {
            negativeBalanceMessage.hide();
        }
    }
}

function buyItem(button) {
    let price = Number(button.attribute("data-price"));
    let feedback = button.elt.nextElementSibling;

    balance -= price;
    storeItem(storageKey, balance);
    updateBalance();
    feedback.textContent = random(messages);
}
