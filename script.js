// === Site header and navigation (used across all pages) ===

// Identify both the burger button and menu in the HTML using their IDs
const burgerBtn = document.getElementById("burger-btn");
const mainNav = document.getElementById("main-nav");

// Write a function to open and close the mobile menu
function toggleMenu() {
    mainNav.classList.toggle("open");

    // Update the aria-expanded attribute for screen reader compatibility
    if (mainNav.classList.contains("open")) {
        burgerBtn.setAttribute("aria-expanded", "true");
    } else {
        burgerBtn.setAttribute("aria-expanded", "false");
    }
}

// Run the toggleMenu function when user clicks on the burger button.
if (burgerBtn) {
    burgerBtn.onclick = toggleMenu;
}



// === Products page ===

// 2D array: [0]name, [1]color, [2]price, [3]stock, [4]image source, [5]description
const jumpers = [
    ['Legacy Jumper', 'Red', '£7.99', 'good-stock', 'images/jumpers/jumper1.jpg', 'Perfect for those graduating this year. Get a bargain whilst we have the stock.'],
    ['Legacy Jumper', 'Green', '£7.99', 'last-few', 'images/jumpers/jumper2.jpg', 'Limited stock. Grab these nostalgic items before they make their way onto eBay.'],
    ['Legacy Jumper', 'Blue', '£7.99', 'out-of-stock', 'images/jumpers/jumper3.jpg', 'Sadly we are sold out of this legendary item. Keep an eye out for future stock.'],
    ['Legacy Jumper', 'Cyan', '£7.99', 'good-stock', 'images/jumpers/jumper4.jpg', 'Perfect for those graduating this year. Get a bargain whilst we have the stock.'],
    ['Legacy Jumper', 'Magenta', '£7.99', 'out-of-stock', 'images/jumpers/jumper5.jpg', 'Sadly we are sold out of this legendary item. Keep an eye out for future stock.'],
    ['Legacy Jumper', 'Yellow', '£7.99', 'last-few', 'images/jumpers/jumper6.jpg', 'Limited stock. Grab these nostalgic items before they make their way onto eBay.'],
    ['Legacy Jumper', 'Black', '£7.99', 'out-of-stock', 'images/jumpers/jumper7.jpg', 'Sadly we are sold out of this legendary item. Keep an eye out for future stock.'],
    ['Legacy Jumper', 'Grey', '£7.99', 'good-stock', 'images/jumpers/jumper8.jpg', 'Perfect for those graduating this year. Get a bargain whilst we have the stock.'],
    ['Legacy Jumper', 'Burgundy', '£7.99', 'last-few', 'images/jumpers/jumper9.jpg', 'Limited stock. Grab these nostalgic items before they make their way onto eBay.']
];

const productGrid = document.getElementById("product-grid");

// Making the HTML product card for each matching item
function displayJumpers(filterType) {
    if (!productGrid) {
        return; // So that it doesn't execute out of product.html
    }

    // Clear existing cards before refreshing the grid (otherwise duplicates will appear)
    productGrid.innerHTML = "";

    for (let i = 0; i < jumpers.length; i++) {
        const name = jumpers[i][0];
        const color = jumpers[i][1];
        const price = jumpers[i][2];
        const stock = jumpers[i][3];
        const imagePath = "assets/" + jumpers[i][4];
        const desc = jumpers[i][5];

        // Skip items that are 'out-of-stock'
        if (filterType === "in-stock" && stock === "out-of-stock") {
            continue;
        }

        // Apply faded class and disable Buy button when item is out of stock
        let cardClass = "product-card";
        let buttonHTML = '<button type="button" class="buy-btn" onclick="addToCart(' + i + ')">Add to Cart</button>';

        if (stock === "out-of-stock") {
            cardClass = "product-card out-of-stock";
            buttonHTML = '<button type="button" class="buy-btn" disabled>Out of Stock</button>';
        }

        // Add the product card to the product grid
        productGrid.innerHTML +=
            '<article class="' + cardClass + '">' +
                '<a href="item.html" class="product-link" onclick="openItemPage(' + i + ')">' +
                    '<img src="' + imagePath + '" alt="' + color + ' ' + name + '">' +
                    '<h3>' + name + ' (' + color + ')</h3>' +
                '</a>' +
                '<span class="stock-tag ' + stock + '">' + stock + '</span>' +
                '<p>' + desc + '</p>' +
                '<p class="price">' + price + '</p>' +
                buttonHTML +
            '</article>';
    }
}

// Changes the selected filter button's appearance and refreshes the product grid
function filterJumpers(filterType) {
    const btnAll = document.getElementById("btn-all");
    const btnInStock = document.getElementById("btn-instock");

    if (filterType === "all") {
        btnAll.classList.add("active");
        btnInStock.classList.remove("active");
    } else {
        btnInStock.classList.add("active");
        btnAll.classList.remove("active");
    }

    displayJumpers(filterType);
}

// Saves the clicked jumper to sessionStorage so item.html can read it
function openItemPage(index) {
    sessionStorage.setItem("selectedJumper", JSON.stringify(jumpers[index]));
}

// Adds a jumper directly to localStorage cart
function addToCart(index) {
    let cart = JSON.parse(localStorage.getItem("studentShopCart")) || [];
    cart.push(jumpers[index]);
    localStorage.setItem("studentShopCart", JSON.stringify(cart));
    alert(jumpers[index][1] + " " + jumpers[index][0] + " added to your cart!");
}

// Load all 9 jumpers when products.html opens
if (productGrid) {
    displayJumpers("all");
}



// === Item page: Reading selected jumper from sessionStorage ===

const itemDetail = document.getElementById("item-detail");

// Reads jumper details when clicked from sessionStorage and inputs the details into item.html
function loadItemPage() {
    if (!itemDetail) {
        return; // Prevent from running on products.html (since no item-detail container)
    }

    const savedData = sessionStorage.getItem("selectedJumper");

    // Message if someone visits item.html directly without clicking a product first
    if (!savedData) {
        itemDetail.innerHTML =
            '<p>No jumper selected. Please choose a jumper from the <a href="products.html">Products page</a>.</p>';
        return;
    }

    const jumper = JSON.parse(savedData);
    const name = jumper[0];
    const color = jumper[1];
    const price = jumper[2];
    const stock = jumper[3];
    const imagePath = "assets/" + jumper[4];
    const desc = jumper[5];

    // Disable Add to Cart button if the selected jumper is out of stock
    let buttonHTML = '<button type="button" class="buy-btn" onclick="addSelectedToCart()">Add to Cart</button>';
    if (stock === "out-of-stock") {
        buttonHTML = '<button type="button" class="buy-btn" disabled>Out of Stock</button>';
    }

    itemDetail.innerHTML =
        '<div class="item-card">' +
            '<div class="item-image-box">' +
                '<img src="' + imagePath + '" alt="' + color + ' ' + name + '">' +
            '</div>' +
            '<div class="item-info-box">' +
                '<h2>' + name + ' (' + color + ')</h2>' +
                '<span class="stock-tag ' + stock + '">' + stock + '</span>' +
                '<p class="item-desc">' + desc + '</p>' +
                '<p class="item-price">' + price + '</p>' +
                buttonHTML +
            '</div>' +
        '</div>';
}

// Save the currently viewed jumper from sessionStorage to persistent localStorage cart
function addSelectedToCart() {
    const savedData = sessionStorage.getItem("selectedJumper");
    if (!savedData) {
        return;
    }

    const jumper = JSON.parse(savedData);
    let cart = JSON.parse(localStorage.getItem("studentShopCart")) || [];
    cart.push(jumper);
    localStorage.setItem("studentShopCart", JSON.stringify(cart));
    alert(jumper[1] + " " + jumper[0] + " added to your cart!");
}

// Run loadItemPage when item.html opens
if (itemDetail) {
    loadItemPage();
}


// Cart page (read localStorage, group items, calculate price, apply discount) ===

const cartItemsContainer = document.getElementById("cart-items");
let discountApplied = false;

// Read from local storage, group jumpers and count. Then display cart.html
function renderCart() {
    if (!cartItemsContainer) {
        return; // Stop if we are not on cart.html
    }

    const cart = JSON.parse(localStorage.getItem("studentShopCart")) || [];
    const summaryBox = document.getElementById("cart-summary");

    // Display message if cart is empty. Hide summary.
    if (cart.length === 0) {
        cartItemsContainer.innerHTML =
            '<p class="empty-cart-msg">Your basket is currently empty. Browse our <a href="products.html">Legacy Jumpers</a> to add items.</p>';
        summaryBox.style.display = "none";
        return;
    }

    summaryBox.style.display = "flex";
    cartItemsContainer.innerHTML = "";

    // Group together jumpers of same colour and count quantity. Each group is an object with jumper array and quantity.
    const groupedItems = [];
    for (let i = 0; i < cart.length; i++) {
        const currentJumper = cart[i];
        let existingGroup = null;

        for (let j = 0; j < groupedItems.length; j++) {
            if (groupedItems[j].jumper[1] === currentJumper[1]) {
                existingGroup = groupedItems[j];
                break;
            }
        }

        if (existingGroup) {
            existingGroup.quantity += 1;
        } else {
            groupedItems.push({ jumper: currentJumper, quantity: 1 });
        }
    }

    let subtotal = 0;

    // Build a row for each grouped jumper
    for (let i = 0; i < groupedItems.length; i++) {
        const jumper = groupedItems[i].jumper;
        const qty = groupedItems[i].quantity;
        const name = jumper[0];
        const color = jumper[1];
        const unitPrice = parseFloat(jumper[2].replace("£", "")); // Convert "£7.99" to number 7.99
        const lineTotal = unitPrice * qty;
        const imagePath = "assets/" + jumper[4];

        subtotal += lineTotal;

        cartItemsContainer.innerHTML +=
            '<div class="cart-row">' +
                '<img src="' + imagePath + '" alt="' + color + ' ' + name + '">' +
                '<div class="cart-row-info">' +
                    '<h3>' + name + ' (' + color + ')</h3>' +
                    '<p>Unit Price: £' + unitPrice.toFixed(2) + '</p>' +
                '</div>' +
                '<div class="qty-controls">' +
                    '<button type="button" aria-label="Decrease quantity" onclick="changeQuantity(\'' + color + '\', -1)">-</button>' +
                    '<span>' + qty + '</span>' +
                    '<button type="button" aria-label="Increase quantity" onclick="changeQuantity(\'' + color + '\', 1)">+</button>' +
                '</div>' +
                '<p class="line-total">£' + lineTotal.toFixed(2) + '</p>' +
                '<button type="button" class="remove-btn" onclick="removeItem(\'' + color + '\')">Remove</button>' +
            '</div>';
    }

    // Calculate discount (10% if UCLAN10 promo code is used) and total price. Update the summary box.
    const discountAmount = discountApplied ? subtotal * 0.10 : 0;
    const finalTotal = subtotal - discountAmount;

    document.getElementById("cart-subtotal").textContent = "£" + subtotal.toFixed(2);
    document.getElementById("cart-discount").textContent = "-£" + discountAmount.toFixed(2);
    document.getElementById("cart-total").textContent = "£" + finalTotal.toFixed(2);
}

// Add or subtract 1 from number of jumpers (stored in local storage)
function changeQuantity(color, change) {
    let cart = JSON.parse(localStorage.getItem("studentShopCart")) || [];

    if (change === 1) {
        // Locate matching jumper in main jumpers list and add another entry
        for (let i = 0; i < jumpers.length; i++) {
            if (jumpers[i][1] === color) {
                cart.push(jumpers[i]);
                break;
            }
        }
    } else if (change === -1) {
        // Delete the first entry of jumpers of particular colour
        for (let i = 0; i < cart.length; i++) {
            if (cart[i][1] === color) {
                cart.splice(i, 1);
                break;
            }
        }
    }

    localStorage.setItem("studentShopCart", JSON.stringify(cart));
    renderCart();
}

// Delete all entries for jumpers of a particular colour from local storage
function removeItem(color) {
    let cart = JSON.parse(localStorage.getItem("studentShopCart")) || [];
    const updatedCart = [];

    for (let i = 0; i < cart.length; i++) {
        if (cart[i][1] !== color) {
            updatedCart.push(cart[i]);
        }
    }

    localStorage.setItem("studentShopCart", JSON.stringify(updatedCart));
    renderCart();
}

// Delete all items from cart (stored in local storage)
function clearCart() {
    localStorage.removeItem("studentShopCart");
    discountApplied = false;
    renderCart();
}

// Check entered promo code, if correct then applies 10% off.
function applyDiscount() {
    const input = document.getElementById("discount-input").value.trim().toUpperCase();
    const msg = document.getElementById("discount-msg");

    if (input === "UCLAN10") {
        discountApplied = true;
        msg.textContent = "Code UCLAN10 applied! 10% student discount deducted.";
        msg.style.color = "#339933";
    } else {
        discountApplied = false;
        msg.textContent = "Invalid promo code. Try UCLAN10.";
        msg.style.color = "#BE1622";
    }

    renderCart();
}

// Order confirmation message and clears cart after checkout
function checkoutCart() {
    alert("Thank you for shopping at the University of Lancashire Student Shop!");
    clearCart();
}

// Call renderCart function when cart.html is opened
if (cartItemsContainer) {
    renderCart();
}