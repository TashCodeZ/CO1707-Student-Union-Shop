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