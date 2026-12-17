
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MOBILE MENU

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// WHATSAPP CONTACT FORM

const contactForm = document.getElementById("contactForm");

// Replace with your actual WhatsApp number.
// Include country code without + or spaces.
const farmWhatsApp = "919067295205";

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const email = document.getElementById("email").value.trim();

    const product = document.getElementById("product").value;

    const message = document.getElementById("message").value.trim();


    if (!name || !phone || !product || !message) {

        alert("Please fill all required fields.");

        return;

    }


    const whatsappMessage =
        "Hello Gatha Poultry Farm!" +
        "\n\nCustomer Name: " + name +
        "\nPhone: " + phone +
        "\nEmail: " + (email || "Not provided") +
        "\nProduct: " + product +
        "\nMessage: " + message;


    const whatsappURL =
        "https://wa.me/" + farmWhatsApp +
        "?text=" + encodeURIComponent(whatsappMessage);


    if (!/^91\d{10}$/.test(farmWhatsApp)) {

        alert("Please configure the correct farm WhatsApp number in script.js.");

        return;

    }

    window.open(whatsappURL, "_blank", "noopener");

});
