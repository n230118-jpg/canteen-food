

let cartItems = [];

const gst = 5;


function addFood(name, price) {

    let item = {
        name: name,
        price: price
    };

    cartItems.push(item);

    displayCart();
    Swal.fire({
        title: "Added to Cart!",
        text: name + " added successfully.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false
    });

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


    if (cartItems.length === 0) {
        output = "Your cart is empty.";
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


async function placeOrder() {

    if (cartItems.length === 0) {

        await Swal.fire({
            title: "Empty Cart!",
            text: "Please add food items first.",
            icon: "warning",
            confirmButtonText: "Okay"
        });

    } else {


        let answer = await Swal.fire({
            title: "Confirm Your Order?",
            text: "Do you want to place your order?",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Yes, Place Order",
            cancelButtonText: "Cancel"
        });

        if (answer.isConfirmed) {
            let result = await Swal.fire({
                title: "Enter Your Name",
                input: "text",
                inputPlaceholder: "Your name",
                showCancelButton: true,
                confirmButtonText: "Continue",
                inputValidator: (value) => {
                    if (!value || !value.trim()) {
                        return "Please enter your name!";
                    }
                }
            });

            if (result.isConfirmed) {

                let name = result.value.trim();

                

                await Swal.fire({
                    title: "Order Placed!",
                    text: "Thank you " + name +
                          "! Your order is placed successfully.",
                    icon: "success",
                    confirmButtonText: "Great!"
                });

                

                cartItems = [];

                displayCart();

            }

        }

    }

}


let typewriter=new Typewriter('#jyo',{
    loop:true,
    delay:50,
    deleteSpeed:30
});
typewriter
.typeString("Welcome to RGUKT canteen")
.pauseFor(1500)
.deleteAll()
.typeString("Where u can taste good food")
.pauseFor(1500)
.deleteAll()
.start();

AOS.init({
    duration: 1000,
    once: true
});


particlesJS("particles-js", {

    "particles": {

        "number": {
            "value": 60,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },

        "color": {
            "value": "#228B22"
        },

        "shape": {
            "type": "circle"
        },

        "opacity": {
            "value": 0.5
        },

        "size": {
            "value": 3
        },

        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#228B22",
            "opacity": 0.3,
            "width": 1
        },

        "move": {
            "enable": true,
            "speed": 2,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out"
        }

    },

    "interactivity": {

        "detect_on": "window",

        "events": {

            "onhover": {
                "enable": true,
                "mode": "repulse"
            },

            "onclick": {
                "enable": true,
                "mode": "push"
            }

        }

    },

    "retina_detect": true

});