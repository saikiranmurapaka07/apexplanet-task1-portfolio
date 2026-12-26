
// Run when the page loads
window.addEventListener("load", function () {
    console.log("Portfolio loaded successfully!");
});

// Display current year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Contact form functionality
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const status = document.getElementById("formStatus");

        if (name === "") {
            status.textContent = "Please enter your name.";
            status.style.color = "red";
            return;
        }

        status.textContent =
            "Thank you, " + name + "! Your message was submitted successfully.";

        status.style.color = "green";

        contactForm.reset();

    });

}
