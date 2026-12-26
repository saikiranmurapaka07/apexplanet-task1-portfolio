
// Show a welcome message when the page loads
window.addEventListener("load", function () {
    console.log("Welcome to my portfolio!");
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
    
});

// Display current year in the footer
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}