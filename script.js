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