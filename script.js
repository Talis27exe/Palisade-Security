// Select the HTML elements
const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".navigation");
if (menuButton && navigation) {
	// Open or close the navigation when clicked
	menuButton.addEventListener("click", function() {
		navigation.classList.toggle("open");

	if (navigation.classList.contains("open")) {
		menuButton.textContent = "✕";
		menuButton.setAttribute("aria-expanded", "true");
	} else {
		menuButton.textContent = "☰";
		menuButton.setAttribute("aria-expanded", "false");
		}
	});

	// Close the navigation when Escape is pressed
	document.addEventListener("keydown", function(event) {
		if (event.key === "Escape") {
			navigation.classList.remove("open");
			menuButton.textContent = "☰";
			menuButton.setAttribute("aria-expanded", "false");
		}
	});
}

// =================================
// Contact Form
// =================================

// Select the contact form
const contactForm = document.querySelector("#contact-form");

// Only run this code on pages containing the form
if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        // Prevent the browser from submitting the form
        event.preventDefault();

        // Display a demonstration confirmation
        document.querySelector("#form-status").textContent =
            "Demonstration complete. No information has been transmitted.";

        // Clear the form fields
        contactForm.reset();

    });

}

// =================================
// SMART HEADER
// =================================

const smartHeader = document.querySelector(".smart-header");

let lastScrollY = window.scrollY;

if (smartHeader) {

    window.addEventListener("scroll", function() {

        const currentScrollY = Math.max(0, window.scrollY);

        const menuIsOpen =
            navigation && navigation.classList.contains("open");

        // Keep the header visible at the top
        if (currentScrollY <= 10) {

            smartHeader.classList.remove("header-hidden");
            smartHeader.classList.remove("header-scrolled");

        } else {

            smartHeader.classList.add("header-scrolled");

            // Hide the header when scrolling down
            if (currentScrollY > lastScrollY && !menuIsOpen) {

                smartHeader.classList.add("header-hidden");

            } else {

                // Reveal the header when scrolling up
                smartHeader.classList.remove("header-hidden");

            }

        }

        lastScrollY = currentScrollY;

    });

}