
const whatsappNumber = "2348099995541";

const applicationForm = document.getElementById("applicationForm");

const serviceSelect = document.getElementById("service");

const serviceButtons = document.querySelectorAll(".service-apply");


// Automatically select a service when clicked
serviceButtons.forEach((button) => {
    button.addEventListener("click", () => {
        serviceSelect.value = button.dataset.service;
    });
});


// Handle customer application
applicationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get customer information
    const customerName =
        document.getElementById("customerName").value.trim();

    const customerPhone =
        document.getElementById("customerPhone").value.trim();

    const service =
        document.getElementById("service").value;

    const projectDetails =
        document.getElementById("projectDetails").value.trim();

    const budget =
        document.getElementById("budget").value;


    // Create application message
    const message = `
MBQ DEV - SERVICE APPLICATION

Customer Name: ${customerName}

Customer Phone: ${customerPhone}

Service Requested: ${service}

Project Details:
${projectDetails}

Estimated Budget: ${budget}

I would like to apply for your services.
    `;


    // Encode message for WhatsApp
    const encodedMessage = encodeURIComponent(message);


    // Create WhatsApp link
    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;


    // Open WhatsApp with the application
    window.open(whatsappURL, "_blank");

});


// Update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();
