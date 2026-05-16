document.getElementById("whatsappForm").addEventListener("submit", function (e) {

    e.preventDefault();

    // Get form values
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let query = document.getElementById("query").value;

    // Your WhatsApp number with country code
    let phoneNumber = "917020094352";

    // Create message
    let message =
        `Hello Swapnapurti Creation,

Name: ${name}
Email: ${email}

Query:
${query}`;

    // Convert message for URL
    let encodedMessage = encodeURIComponent(message);

    // Open WhatsApp directly
    let whatsappURL =
        `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`;

    // Redirect to WhatsApp
    window.location.href = whatsappURL;

});