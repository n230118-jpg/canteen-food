/* 1. VARIABLES AND SCOPE */

// Global variables
var canteen = "RGUKT Canteen";
let quantity = 2;
const gst = 5;

function variables() {

    var food = "Biryani";
    let price = 150;

    if (true) {
        let discount = 20;
        console.log("Block discount:", discount);
    }

    function innerFunction() {
        console.log("Global variable:", canteen);
    }

    innerFunction();

    document.getElementById("voutput").innerHTML =
        "Canteen: " + canteen +
        "<br>Food: " + food +
        "<br>Price: " + price +
        "<br>Quantity: " + quantity +
        "<br>GST: " + gst;

    console.log("Variable demonstration completed");
}


/* 2. JAVASCRIPT FUNCTIONS */

// Normal function
function normalFunction() {

    function total(a, b) {
        return a * b;
    }

    document.getElementById("foutput").innerHTML =
        "Total = " + total(100, 2);
}


// Function expression
function expressionFunction() {

    let calculateGST = function(amount) {
        return amount * 0.05;
    };

    document.getElementById("foutput").innerHTML =
        "GST = " + calculateGST(500);
}


// Arrow function
function arrowFunction() {

    let discount = (amount) => amount * 0.10;

    document.getElementById("foutput").innerHTML =
        "Discount = " + discount(500);
}


// IIFE function
function iifeFunction() {

    (function() {
        document.getElementById("foutput").innerHTML =
            "Application Initialized!";
    })();

}


/* 3. JAVASCRIPT EVENTS */

// Click event
function clickEvent() {

    document.getElementById("eoutput").innerHTML =
        "Button clicked!";
}


// Double click event
function doubleClickEvent() {

    document.getElementById("eoutput").innerHTML =
        "Button double clicked!";
}


// Input event
function inputEvent() {

    let value = document.getElementById("myInput").value;

    document.getElementById("inputOutput").innerHTML =
        "You typed: " + value;
}


/* 4. EVENT TRIGGERS */

// Add event listener
function addEvent() {

    document.getElementById("sampleButton")
    .addEventListener("click", sampleMessage);

    document.getElementById("toutput").innerHTML =
        "Event listener added!";
}


function sampleMessage() {

    document.getElementById("toutput").innerHTML =
        "Sample button clicked!";
}


// Remove event listener
function removeEvent() {

    document.getElementById("sampleButton")
    .removeEventListener("click", sampleMessage);

    document.getElementById("toutput").innerHTML =
        "Event listener removed!";
}


// Automatically click another button
function autoClick() {

    document.getElementById("sampleButton").click();

}


/* 5. POPUP BOXES */

// Alert
function showAlert() {

    alert("Welcome to Campus Canteen!");

}


// Confirm
function showConfirm() {

    let answer = confirm("Do you want to continue?");

    if (answer == true) {
        alert("Confirmed!");
    }
    else {
        alert("Cancelled!");
    }

}


// Prompt
function showPrompt() {

    let name = prompt("Enter your name:");

    if (name != null && name.trim() != "") {

        document.getElementById("poutput").innerHTML =
            "Welcome " + name + "!";

    }

}


/* 6. FOOD MENU AND SHOPPING CART */

let cartItems = [];
let total = 0;


// Add food
function addFood(name, price) {

    cartItems.push(name + " - Rs." + price);

    total = total + price;

    displayCart();

}


// Display cart
function displayCart() {

    let output = "";

    for (let i = 0; i < cartItems.length; i++) {

        output = output + cartItems[i] + "<br>";

    }

    document.getElementById("cartOutput").innerHTML =
        output;

    let tax = total * 0.05;

    let discount = total * 0.10;

    let finalAmount = total + tax - discount;

    document.getElementById("billOutput").innerHTML =
        "Subtotal: Rs." + total +
        "<br>GST (5%): Rs." + tax +
        "<br>Discount (10%): Rs." + discount +
        "<br><b>Final Bill: Rs." + finalAmount + "</b>";

}


/* 7. PLACE ORDER */

function placeOrder() {

    if (cartItems.length == 0) {

        alert("Please add food items first!");
        return;

    }

    let answer = confirm("Do you want to place your order?");

    if (answer == true) {

        let name = prompt("Enter your name:");

        if (name == null || name.trim() == "") {
            alert("Please enter your name!");
            return;
        }

        alert("Thank you " + name +
        "! Your order is successful.");

        cartItems = [];
        total = 0;

        document.getElementById("cartOutput").innerHTML =
            "Your cart is empty.";

        document.getElementById("billOutput").innerHTML = "";

    }
    else {

        alert("Order cancelled!");

    }

}
