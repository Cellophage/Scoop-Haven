
// ===================================
// SCOOP HAVEN SHOPPING CART
// ===================================

// Load saved cart or create an empty one
let cart = JSON.parse(localStorage.getItem("scoopHavenCart")) || [];


// ===================================
// SAVE CART
// ===================================

function saveCart() {
    localStorage.setItem("scoopHavenCart", JSON.stringify(cart));
}


// ===================================
// ADD ICE CREAM TO CART
// ===================================

const addButtons = document.querySelectorAll(
    ".add-to-cart:not(#add-toppings-btn)"
);

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let name = button.dataset.name;
        let price = Number(button.dataset.price);

        if (!name || !Number.isFinite(price)) return;

        let existingItem = cart.find(function(item) {
            return item.name === name;
        });

        if (existingItem) {

            existingItem.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        saveCart();
        displayCart();

        alert(name + " added to your cart!");

    });

});


// ===================================
// TOPPINGS SELECTION
// ===================================

const toppingCheckboxes = document.querySelectorAll(".topping-select");

const selectedToppings = document.getElementById("selected-toppings");

const toppingTotal = document.getElementById("topping-total");

const addToppingsButton = document.getElementById("add-toppings-btn");


// Update topping selection and price
function updateToppingSummary() {

    let selected = [];
    let total = 0;

    toppingCheckboxes.forEach(function(checkbox) {

        if (checkbox.checked) {

            let name = checkbox.value;
            let price = Number(checkbox.dataset.price);

            selected.push({
                name: name,
                price: price
            });

            total += price;

        }

    });

    if (selectedToppings && toppingTotal) {

        selectedToppings.innerHTML = "";

        if (selected.length === 0) {

            selectedToppings.textContent = "No toppings selected yet.";

        } else {

            selected.forEach(function(item) {

                let topping = document.createElement("p");

                topping.textContent =
                    item.name + " - GH₵ " + item.price;

                selectedToppings.appendChild(topping);

            });

        }

        toppingTotal.textContent = total;

    }

}


// Listen for topping selections
toppingCheckboxes.forEach(function(checkbox) {

    checkbox.addEventListener("change", updateToppingSummary);

});


// Add selected toppings to cart
if (addToppingsButton) {

    addToppingsButton.addEventListener("click", function() {

        let selected = Array.from(toppingCheckboxes).filter(function(checkbox) {
            return checkbox.checked;
        });

        if (selected.length === 0) {

            alert("Please select at least one topping!");

            return;

        }

        selected.forEach(function(checkbox) {

            let name = "Topping: " + checkbox.value;
            let price = Number(checkbox.dataset.price);

            let existingItem = cart.find(function(item) {
                return item.name === name;
            });

            if (existingItem) {

                existingItem.quantity++;

            } else {

                cart.push({
                    name: name,
                    price: price,
                    quantity: 1
                });

            }

        });

        saveCart();
        displayCart();

        alert("Your selected toppings have been added to your cart!");

        // Reset topping selections
        toppingCheckboxes.forEach(function(checkbox) {
            checkbox.checked = false;
        });

        updateToppingSummary();

    });

}


// Show initial topping summary
updateToppingSummary();


// ===================================
// DISPLAY SHOPPING CART
// ===================================

const cartItems = document.getElementById("cart-items");

const cartTotal = document.getElementById("cart-total");

const clearButton = document.getElementById("clear-cart");


function displayCart() {

    // Only display cart if cart elements exist
    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is currently empty.</p>";

    }

    cart.forEach(function(item) {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        let product = document.createElement("div");

        product.classList.add("cart-item");

        product.innerHTML = `
            <span>${item.name} x ${item.quantity}</span>
            <strong>GH₵ ${itemTotal}</strong>
        `;

        cartItems.appendChild(product);

    });

    cartTotal.textContent = total;

}


// ===================================
// CLEAR SHOPPING CART
// ===================================

if (clearButton) {

    clearButton.addEventListener("click", function() {

        cart = [];

        saveCart();

        displayCart();

    });

}


// ===================================
// INITIALISE CART
// ===================================

displayCart();


// ===================================
// SCOOP HAVEN - CHECKOUT FUNCTIONALITY
// ===================================

// Get checkout page elements
const checkoutItems = document.getElementById("checkout-items");

const checkoutSubtotal = document.getElementById("checkout-subtotal");

const checkoutDelivery = document.getElementById("checkout-delivery");

const checkoutTotal = document.getElementById("checkout-total");

const checkoutForm = document.getElementById("checkout-form");

const deliveryOptions = document.querySelectorAll(
    'input[name="delivery-method"]'
);


// ===================================
// DISPLAY CHECKOUT ORDER
// ===================================

function displayCheckout() {

    // Only run on the checkout page
    if (!checkoutItems) return;

    // Retrieve the latest saved cart
    cart = JSON.parse(localStorage.getItem("scoopHavenCart")) || [];

    checkoutItems.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {

        checkoutItems.textContent = "Your cart is currently empty.";

    }

    cart.forEach(function(item) {

        let itemTotal = Number(item.price) * Number(item.quantity);

        subtotal += itemTotal;

        let product = document.createElement("div");

        let productName = document.createElement("span");

        let productPrice = document.createElement("strong");

        productName.textContent =
            item.name + " x " + item.quantity;

        productPrice.textContent =
            "GH₵ " + itemTotal.toFixed(2);

        product.appendChild(productName);

        product.appendChild(productPrice);

        checkoutItems.appendChild(product);

    });


    // Calculate delivery fee
    let selectedMethod = document.querySelector(
        'input[name="delivery-method"]:checked'
    );

    let deliveryFee = 5;

    if (selectedMethod && selectedMethod.value === "pickup") {

        deliveryFee = 0;

    }


    // Calculate final total
    let finalTotal = subtotal + deliveryFee;


    // Display prices
    checkoutSubtotal.textContent = subtotal.toFixed(2);

    checkoutDelivery.textContent = deliveryFee.toFixed(2);

    checkoutTotal.textContent = finalTotal.toFixed(2);

}


// ===================================
// UPDATE DELIVERY METHOD
// ===================================

deliveryOptions.forEach(function(option) {

    option.addEventListener("change", function() {

        displayCheckout();

        updateAddressRequirement();

    });

});


// Make delivery address compulsory only
// when home delivery is selected
function updateAddressRequirement() {

    const address = document.getElementById("delivery-address");

    const selectedMethod = document.querySelector(
        'input[name="delivery-method"]:checked'
    );

    if (address && selectedMethod) {

        address.required = selectedMethod.value === "delivery";

    }

}


// ===================================
// PLACE ORDER
// ===================================

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get latest cart
        cart = JSON.parse(localStorage.getItem("scoopHavenCart")) || [];

        if (cart.length === 0) {

            alert("Your cart is empty! Please add some delicious treats first.");

            return;

        }


        // Get customer information
        let customerName = document.getElementById("customer-name").value.trim();

        let customerPhone = document.getElementById("customer-phone").value.trim();

        let customerEmail = document.getElementById("customer-email").value.trim();

        let customerAddress = document.getElementById("delivery-address").value.trim();

        let orderNotes = document.getElementById("order-notes").value.trim();

        let selectedMethod = document.querySelector(
            'input[name="delivery-method"]:checked'
        );


        // Calculate order
        let subtotal = cart.reduce(function(total, item) {

            return total + Number(item.price) * Number(item.quantity);

        }, 0);

        let deliveryFee = selectedMethod &&
                          selectedMethod.value === "pickup" ? 0 : 5;

        let finalTotal = subtotal + deliveryFee;


        // Create order record for this demonstration
        let order = {

            customer: {
                name: customerName,
                phone: customerPhone,
                email: customerEmail,
                address: customerAddress,
                notes: orderNotes
            },

            deliveryMethod: selectedMethod ? selectedMethod.value : "delivery",

            items: cart,

            subtotal: subtotal,

            deliveryFee: deliveryFee,

            total: finalTotal,

            date: new Date().toISOString()

        };


        // Save order in browser storage
        localStorage.setItem(
            "scoopHavenLastOrder",
            JSON.stringify(order)
        );


        alert(
            "Thank you, " + customerName + "!\n\n" +
            "Your order details have been saved.\n\n" +
            "Subtotal: GH₵ " + subtotal.toFixed(2) + "\n" +
            "Delivery: GH₵ " + deliveryFee.toFixed(2) + "\n" +
            "Total: GH₵ " + finalTotal.toFixed(2) + "\n\n" +
            "Thank you for choosing Scoop Haven!"
        );


        // Clear shopping cart after successful demo submission
        cart = [];

        saveCart();

        displayCart();

        displayCheckout();

        checkoutForm.reset();

        updateAddressRequirement();

    });

}


// ===================================
// INITIALISE CHECKOUT
// ===================================

updateAddressRequirement();

displayCheckout();
function checkout() {
    alert("Thank you for shopping at Scoop Haven!");
}