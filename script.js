
// Run when the page loads
window.addEventListener("load", function () {
    console.log("Portfolio loaded successfully!");
});

// Display current year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// Improved contact form validation
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const status = document.getElementById("formStatus");

        status.style.color = "red";

        if (name.length < 3) {
            status.textContent = "Name must contain at least 3 characters.";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            status.textContent = "Please enter a valid email address.";
            return;
        }

        if (message.length < 10) {
            status.textContent = "Message must contain at least 10 characters.";
            return;
        }

        status.textContent =
            "Thank you, " + name + "! Your message was submitted successfully.";

        status.style.color = "green";

        contactForm.reset();
    });
}
