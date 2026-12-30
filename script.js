
let cartItems = [];

const gst = 5;


function addFood(name, price) {

    let item = {
        name: name,
        price: price
    };

    cartItems.push(item);

    displayCart();

}


function displayCart() {

    let output = "";
    let subtotal = 0;

    for (let i = 0; i < cartItems.length; i++) {

        output += cartItems[i].name +
                  " - ₹" + cartItems[i].price +
                  "<br>";

        subtotal = subtotal + cartItems[i].price;

    }

    document.getElementById("cartItems").innerHTML = output;


    let gstAmount = subtotal * gst / 100;


    let discount = (amount) => amount * 10 / 100;

    let discountAmount = 0;

    if (subtotal >= 200) {
        discountAmount = discount(subtotal);
    }

    let finalTotal = subtotal + gstAmount - discountAmount;

    document.getElementById("subtotal").innerHTML = subtotal;

    document.getElementById("gstAmount").innerHTML = gstAmount.toFixed(2);

    document.getElementById("discountAmount").innerHTML = discountAmount.toFixed(2);

    document.getElementById("finalTotal").innerHTML = finalTotal.toFixed(2);

}

function placeOrder() {

    if (cartItems.length === 0) {

        alert("Please add food items first!");

    } else {

        let answer = confirm("Do you want to place your order?");

        if (answer === true) {

            let name = prompt("Enter your name:");

            if (name !== null && name.trim() !== "") {

                alert("Thank you " + name + "! Your order is placed successfully.");

                cartItems = [];

                displayCart();

            } else {

                alert("Please enter your name.");

            }

        }

    }

}