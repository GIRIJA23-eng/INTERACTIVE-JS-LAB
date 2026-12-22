
const collegeName = "ABC Engineering College";

const scopeBtn = document.getElementById("scopeBtn");

scopeBtn.addEventListener("click", function() {

    console.log("==================================");
    console.log("   JAVASCRIPT VARIABLES & SCOPE");
    console.log("==================================");

    // 1. VARIABLES

    console.log("\n1. VARIABLES IN JAVASCRIPT");
    console.log("Variables are used to store data.");

    var canteenName = "Campus Canteen";
    let foodItem = "Chicken Biryani";
    const price = 150;
    let quantity = 2;

    console.log("\nVariable Declaration:");

    console.log("var canteenName = " + canteenName);
    console.log("let foodItem = " + foodItem);
    console.log("const price = " + price);
    console.log("let quantity = " + quantity);

    console.log("\nExplanation:");
    console.log("var is used to declare a function-scoped variable.");
    console.log("let is used to declare a block-scoped variable that can be updated.");
    console.log("const is used to declare a block-scoped variable that cannot be reassigned.");

    quantity = 3;

    console.log("\nUpdated quantity using let: " + quantity);
    console.log("Price remains fixed at: Rs." + price);


    // 2. GLOBAL SCOPE

    console.log("\n==================================");
    console.log("2. GLOBAL SCOPE");
    console.log("==================================");

    console.log("Global variables are declared outside functions.");
    console.log("College Name: " + collegeName);

    function displayCollege() {
        console.log("Accessing global variable inside a function:");
        console.log(collegeName);
    }

    displayCollege();


    // 3. FUNCTION SCOPE

    console.log("\n==================================");
    console.log("3. FUNCTION SCOPE");
    console.log("==================================");

    function canteenDetails() {

        var canteenLocation = "College Campus";

        console.log("The location variable is declared inside canteenDetails().");
        console.log("Canteen Location: " + canteenLocation);
        console.log("It can be accessed inside this function.");
    }

    canteenDetails();


    // 4. BLOCK SCOPE

    console.log("\n==================================");
    console.log("4. BLOCK SCOPE");
    console.log("==================================");

    if (true) {

        let itemQuantity = 2;
        const totalPrice = price * itemQuantity;

        console.log("let and const are declared inside an if block.");
        console.log("Item Quantity: " + itemQuantity);
        console.log("Price per item: Rs." + price);
        console.log("Total Price = Price x Quantity");
        console.log("Total Price = Rs." + totalPrice);
    }

    console.log("The block-scoped variables are accessible only inside their block.");


    // 5. LEXICAL SCOPE AND NESTED FUNCTIONS

    console.log("\n==================================");
    console.log("5. LEXICAL SCOPE");
    console.log("==================================");

    function outerFunction() {

        let customerName = "Campus Student";

        console.log("Outer Function stores customer name: " + customerName);

        function innerFunction() {

            let orderMessage = "Your order is being prepared.";

            console.log("Inner Function accesses outer function variable:");
            console.log("Customer Name: " + customerName);

            console.log("Inner Function's own variable:");
            console.log("Order Message: " + orderMessage);
        }

        innerFunction();
    }

    outerFunction();

    console.log("\n==================================");
    console.log("   END OF VARIABLES & SCOPE");
    console.log("==================================");

});

// ==================================
// MODULE 2: JAVASCRIPT FUNCTIONS
// ==================================

// 1. FUNCTION DECLARATION

const declarationBtn = document.getElementById("declarationBtn");

declarationBtn.addEventListener("click", function() {

    console.log("\n===== FUNCTION DECLARATION =====");

    function welcomeCustomer() {
        console.log("Welcome to Campus Canteen!");
    }

    function calculateTotal(price, quantity) {
        return price * quantity;
    }

    welcomeCustomer();

    let total = calculateTotal(150, 2);

    console.log("Food Price: Rs.150");
    console.log("Quantity: 2");
    console.log("Total Price: Rs." + total);

});


// 2. FUNCTION EXPRESSION

const expressionBtn = document.getElementById("expressionBtn");

expressionBtn.addEventListener("click", function() {

    console.log("\n===== FUNCTION EXPRESSION =====");

    const calculateGST = function(amount) {
        return amount * 0.05;
    };

    let amount = 300;
    let gst = calculateGST(amount);

    console.log("Order Amount: Rs." + amount);
    console.log("GST Rate: 5%");
    console.log("GST Amount: Rs." + gst);
    console.log("Total with GST: Rs." + (amount + gst));

});


// 3. ARROW FUNCTION

const arrowBtn = document.getElementById("arrowBtn");

arrowBtn.addEventListener("click", function() {

    console.log("\n===== ARROW FUNCTION =====");

    const calculateDiscount = (amount) => {
        return amount * 0.10;
    };

    let amount = 300;
    let discount = calculateDiscount(amount);

    console.log("Order Amount: Rs." + amount);
    console.log("Discount Rate: 10%");
    console.log("Discount Amount: Rs." + discount);
    console.log("Price After Discount: Rs." + (amount - discount));

});


// 4. ANONYMOUS FUNCTION

const anonymousBtn = document.getElementById("anonymousBtn");

anonymousBtn.addEventListener("click", function() {

    console.log("\n===== ANONYMOUS FUNCTION =====");

    let customerName = "girija";

    console.log("Customer Name: " + customerName);
    console.log("Your order has been received.");

    const showOrderMessage = function() {
        console.log("Your food is being prepared.");
    };

    showOrderMessage();

});


// 5. IIFE

const iifeBtn = document.getElementById("iifeBtn");

iifeBtn.addEventListener("click", function() {

    console.log("\n===== IIFE FUNCTION =====");

    (function() {
        console.log("This is an Immediately Invoked Function Expression.");
        console.log("IIFE executes immediately after it is created.");
        console.log("Welcome to Campus Canteen!");
    })();

});


// 6. ORDER CONFIRMATION FUNCTION

function displayOrderConfirmation(customerName, totalAmount) {

    console.log("\n===== ORDER CONFIRMATION =====");
    console.log("Customer Name: " + customerName);
    console.log("Your order has been confirmed.");
    console.log("Final Amount: Rs." + totalAmount);

}
// 1. MOUSE EVENTS

const mouseArea = document.getElementById("mouseArea");
const mouseOutput = document.getElementById("mouseOutput");
const mousePosition = document.getElementById("mousePosition");
const mouseTestBtn = document.getElementById("mouseTestBtn");

mouseArea.addEventListener("click", function() {
    mouseOutput.textContent = "Mouse Click Event occurred.";
    console.log("Click Event: Mouse clicked.");
});

mouseArea.addEventListener("dblclick", function() {
    mouseOutput.textContent = "Double Click Event occurred.";
    console.log("Double Click Event: Mouse clicked twice.");
});

mouseArea.addEventListener("mouseover", function() {
    mouseArea.classList.add("active");
    mouseOutput.textContent = "Mouse Over Event occurred.";
    console.log("Mouse Over Event: Mouse entered the area.");
});

mouseArea.addEventListener("mouseout", function() {
    mouseArea.classList.remove("active");
    mouseOutput.textContent = "Mouse Out Event occurred.";
    console.log("Mouse Out Event: Mouse left the area.");
});

mouseArea.addEventListener("mousedown", function() {
    mouseOutput.textContent = "Mouse Down Event occurred.";
    console.log("Mouse Down Event: Mouse button pressed.");
});

mouseArea.addEventListener("mouseup", function() {
    mouseOutput.textContent = "Mouse Up Event occurred.";
    console.log("Mouse Up Event: Mouse button released.");
});

mouseArea.addEventListener("mousemove", function(event) {
    mousePosition.textContent =
        "Mouse Position: X = " + event.offsetX +
        ", Y = " + event.offsetY;
});

mouseTestBtn.addEventListener("click", function() {
    mouseOutput.textContent = "Mouse Events Testing Started!";
    console.log("===== MOUSE EVENTS =====");
    console.log("Try click, double click, mouse over, mouse out,");
    console.log("mouse down, mouse up and mouse move.");
});
const keyboardInput = document.getElementById("keyboardInput");
const keyboardOutput = document.getElementById("keyboardOutput");
const keyboardTestBtn = document.getElementById("keyboardTestBtn");

keyboardInput.addEventListener("keydown", function(event) {
    keyboardOutput.textContent = "Key Down: " + event.key;
    console.log("Key Down Event: " + event.key);
});

keyboardInput.addEventListener("keyup", function(event) {
    keyboardOutput.textContent = "Key Up: " + event.key;
    console.log("Key Up Event: " + event.key);
});

keyboardTestBtn.addEventListener("click", function() {
    console.log("\n===== KEYBOARD EVENTS =====");
    console.log("Type something in the keyboard input field.");
    keyboardInput.focus();
});


// 3. FORM EVENTS

const eventForm = document.getElementById("eventForm");
const eventName = document.getElementById("eventName");
const eventFood = document.getElementById("eventFood");
const formOutput = document.getElementById("formOutput");
const formTestBtn = document.getElementById("formTestBtn");

eventName.addEventListener("input", function() {
    console.log("Input Event: " + eventName.value);
    formOutput.textContent = "Customer Name: " + eventName.value;
});

eventFood.addEventListener("change", function() {
    console.log("Change Event: " + eventFood.value);
    formOutput.textContent = "Selected Food: " + eventFood.value;
});

eventName.addEventListener("focus", function() {
    console.log("Focus Event: Name field selected.");
});

eventName.addEventListener("blur", function() {
    console.log("Blur Event: Name field lost focus.");
});

eventForm.addEventListener("submit", function(event) {
    event.preventDefault();

    console.log("\n===== FORM SUBMIT EVENT =====");
    console.log("Customer Name: " + eventName.value);
    console.log("Selected Food: " + eventFood.value);

    formOutput.textContent =
        "Form submitted successfully for " + eventName.value + ".";

});

formTestBtn.addEventListener("click", function() {
    console.log("\n===== FORM EVENTS =====");
    console.log("Enter a name, select food and submit the form.");
    console.log("Try input, change, focus, blur and submit events.");
    eventName.focus();
});


// 4. WINDOW AND DOCUMENT EVENTS

const windowOutput = document.getElementById("windowOutput");

document.addEventListener("DOMContentLoaded", function() {
    console.log("DOMContentLoaded Event: HTML document is ready.");
});

window.addEventListener("load", function() {
    console.log("Load Event: Page and its resources are loaded.");
    windowOutput.textContent = "Page loaded successfully.";
});

window.addEventListener("resize", function() {
    console.log("Resize Event: Browser window size changed.");
    windowOutput.textContent = "Browser window resized.";
});

window.addEventListener("scroll", function() {
    console.log("Scroll Event: Page is scrolling.");
    windowOutput.textContent = "Page scroll event occurred.";
});

// ==========================================
// MODULE 4: EVENT TRIGGERS & HANDLING
// ==========================================

// 1. DOM ONCLICK

const domClickBtn = document.getElementById("domClickBtn");

domClickBtn.onclick = function() {
    console.log("DOM onclick: Button clicked!");
};


// 2. ADD EVENT LISTENER

const addEventBtn = document.getElementById("addEventBtn");
const removeEventBtn = document.getElementById("removeEventBtn");

function showEventMessage() {
    console.log("addEventListener: Event executed successfully.");
}

addEventBtn.addEventListener("click", showEventMessage);


// 3. REMOVE EVENT LISTENER

removeEventBtn.addEventListener("click", function() {

    addEventBtn.removeEventListener("click", showEventMessage);

    console.log("removeEventListener: Event listener removed.");

});


// 4. PROGRAMMATIC CLICK()

const targetBtn = document.getElementById("targetBtn");
const triggerBtn = document.getElementById("triggerBtn");

targetBtn.addEventListener("click", function() {
    console.log("Target button was clicked!");
});

triggerBtn.addEventListener("click", function() {

    console.log("Triggering target button programmatically.");

    targetBtn.click();

});


// 5. DISPATCH EVENT

const dispatchBtn = document.getElementById("dispatchBtn");

dispatchBtn.addEventListener("customMessage", function() {
    console.log("dispatchEvent: Custom message event received.");
});

dispatchBtn.addEventListener("click", function() {

    const event = new Event("customMessage");

    dispatchBtn.dispatchEvent(event);

    console.log("Custom event dispatched successfully.");

});


// 6. CUSTOM EVENT

const customEventBtn = document.getElementById("customEventBtn");

customEventBtn.addEventListener("click", function() {

    const orderDetails = new CustomEvent("orderInformation", {
        detail: {
            customer: "Girija",
            food: "Chicken Biryani"
        }
    });

    customEventBtn.dispatchEvent(orderDetails);

});

customEventBtn.addEventListener("orderInformation", function(event) {

    console.log("===== CUSTOM EVENT =====");
    console.log("Customer: " + event.detail.customer);
    console.log("Food: " + event.detail.food);

});


// 7. AUTOMATIC ADD TO CART EVENT

const autoCartBtn = document.getElementById("autoCartBtn");
const cartEventOutput = document.getElementById("cartEventOutput");

autoCartBtn.addEventListener("click", function() {

    const foodButton = document.querySelector(
        '.add-cart-btn[data-name="Veg Fried Rice"]'
    );

    foodButton.click();

    const cartEvent = new CustomEvent("cartUpdated", {
        detail: {
            food: "Veg Fried Rice",
            price: 80
        }
    });

    document.dispatchEvent(cartEvent);

});

document.addEventListener("cartUpdated", function(event) {

    console.log("===== CART UPDATED EVENT =====");
    console.log("Food Added: " + event.detail.food);
    console.log("Price: Rs." + event.detail.price);

    cartEventOutput.textContent =
        event.detail.food + " added to cart successfully!";

});


// 8. ORDER PLACED EVENT

const orderEventBtn = document.getElementById("orderEventBtn");
const orderEventOutput = document.getElementById("orderEventOutput");

orderEventBtn.addEventListener("click", function() {

    const orderPlacedEvent = new CustomEvent("orderPlaced", {
        detail: {
            customer: "Girija",
            message: "Your sample order has been placed."
        }
    });

    document.dispatchEvent(orderPlacedEvent);

});

document.addEventListener("orderPlaced", function(event) {

    console.log("===== ORDER PLACED EVENT =====");
    console.log("Customer: " + event.detail.customer);
    console.log(event.detail.message);

    orderEventOutput.textContent = event.detail.message;

});

// ==================================
// MODULE 5: JAVASCRIPT POPUP BOXES
// ==================================

// 1. ALERT BOX

const alertBtn = document.getElementById("alertBtn");

alertBtn.addEventListener("click", function() {

    alert("Welcome to Campus Canteen!");

    console.log("Alert Box displayed successfully.");

});


// 2. CONFIRM BOX

const confirmBtn = document.getElementById("confirmBtn");

confirmBtn.addEventListener("click", function() {

    let result = confirm("Do you want to confirm your order?");

    if (result === true) {
        alert("Your order has been confirmed!");
        console.log("Customer confirmed the order.");
    } else {
        alert("Your order was cancelled.");
        console.log("Customer cancelled the order.");
    }

});


// 3. PROMPT BOX

const promptBtn = document.getElementById("promptBtn");
const customerOutput = document.getElementById("customerOutput");

promptBtn.addEventListener("click", function() {

    let customerName = prompt("Please enter your name:");

    if (customerName !== null && customerName.trim() !== "") {

        customerOutput.textContent = "Welcome, " + customerName + "!";

        console.log("Customer Name: " + customerName);

    } else {

        customerOutput.textContent = "No customer name entered.";

        console.log("Customer did not enter a name.");

    }

});

// ==========================================
// MODULE 6: FOOD MENU & SHOPPING CART
// ==========================================

const addCartButtons = document.querySelectorAll(".add-cart-btn");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");

const subtotalElement = document.getElementById("subtotal");
const gstElement = document.getElementById("gst");
const discountElement = document.getElementById("discount");
const finalTotalElement = document.getElementById("finalTotal");

const placeOrderBtn = document.getElementById("placeOrderBtn");
const orderOutput = document.getElementById("orderOutput");

let foodCart = [];


// 1. ADD FOOD TO CART

addCartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let foodName = button.dataset.name;
        let foodPrice = Number(button.dataset.price);

        let existingItem = foodCart.find(function(item) {
            return item.name === foodName;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            foodCart.push({
                name: foodName,
                price: foodPrice,
                quantity: 1
            });
        }

        console.log(foodName + " added to cart.");

        displayCart();

    });

});


// 2. DISPLAY CART ITEMS

function displayCart() {

    cartItems.innerHTML = "";

    let totalQuantity = 0;
    let subtotal = 0;

    if (foodCart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    foodCart.forEach(function(item, index) {

        let itemSubtotal = item.price * item.quantity;

        totalQuantity += item.quantity;
        subtotal += itemSubtotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <h4>${item.name}</h4>
                    <p>Price: Rs.${item.price}</p>
                    <p>Subtotal: Rs.${itemSubtotal}</p>
                </div>

                <div class="quantity-controls">

                    <button onclick="decreaseQuantity(${index})">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="increaseQuantity(${index})">+</button>

                </div>

                <button class="remove-btn"
                    onclick="removeCartItem(${index})">
                    Remove
                </button>

            </div>
        `;

    });


    // 3. CALCULATE GST AND DISCOUNT

    let gst = subtotal * 0.05;

    const calculateDiscount = (amount) => amount * 0.10;

    let discount = calculateDiscount(subtotal);

    let finalTotal = subtotal + gst - discount;


    // 4. DISPLAY BILL DETAILS

    cartCount.textContent = "Cart Items: " + totalQuantity;

    subtotalElement.textContent = subtotal.toFixed(2);
    gstElement.textContent = gst.toFixed(2);
    discountElement.textContent = discount.toFixed(2);
    finalTotalElement.textContent = finalTotal.toFixed(2);

}


// 5. INCREASE QUANTITY

function increaseQuantity(index) {

    foodCart[index].quantity++;

    displayCart();

    console.log(foodCart[index].name + " quantity increased.");

}


// 6. DECREASE QUANTITY

function decreaseQuantity(index) {

    if (foodCart[index].quantity > 1) {

        foodCart[index].quantity--;

    } else {

        foodCart.splice(index, 1);

    }

    displayCart();

}


// 7. REMOVE ITEM FROM CART

function removeCartItem(index) {

    let removedItem = foodCart[index].name;

    foodCart.splice(index, 1);

    displayCart();

    console.log(removedItem + " removed from cart.");

}


// 8. PLACE ORDER

placeOrderBtn.addEventListener("click", function() {

    if (foodCart.length === 0) {

        alert("Your cart is empty. Please add food items.");

        return;

    }

    let subtotal = 0;

    foodCart.forEach(function(item) {
        subtotal += item.price * item.quantity;
    });

    let gst = subtotal * 0.05;

    let discount = subtotal * 0.10;

    let finalTotal = subtotal + gst - discount;


    console.log("\n===== FINAL BILL =====");

    foodCart.forEach(function(item) {

        console.log(
            item.name +
            " | Quantity: " + item.quantity +
            " | Price: Rs." + item.price +
            " | Subtotal: Rs." + (item.price * item.quantity)
        );

    });

    console.log("Subtotal: Rs." + subtotal.toFixed(2));
    console.log("GST: Rs." + gst.toFixed(2));
    console.log("Discount: Rs." + discount.toFixed(2));
    console.log("Final Total: Rs." + finalTotal.toFixed(2));


    // 9. CONFIRM ORDER

    let confirmOrder = confirm(
        "Confirm your order?\nFinal Amount: Rs." +
        finalTotal.toFixed(2)
    );

    if (confirmOrder === false) {

        orderOutput.textContent = "Order was cancelled.";

        console.log("Order cancelled by customer.");

        return;

    }


    // 10. GET CUSTOMER NAME USING PROMPT

    let customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {

        alert("Customer name is required. Order was not placed.");

        orderOutput.textContent = "Order was not placed.";

        return;

    }

    customerName = customerName.trim();


    // 11. ORDER CONFIRMATION

    displayOrderConfirmation(customerName, finalTotal);

    alert(
        "Thank you, " + customerName +
        "!\nYour order has been placed successfully."
    );

    orderOutput.textContent =
        "Thank you, " + customerName +
        "! Your order has been placed successfully.";

    foodCart = [];

    displayCart();

});
// IIFE - Application Initialization
(function() {

    console.log("================================");
    console.log("Campus Canteen Application Started");
    console.log("================================");

    displayCart();

})();



