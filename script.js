


document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-nav");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });

        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navigation.classList.remove("open");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open navigation");
            });
        });
    }

    // Footer year
    const year = document.getElementById("year");
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Enquiry modal elements
    const modal = document.getElementById("enquiryModal");
    const closeBtn = document.getElementById("closeEnquiry");
    const form = document.getElementById("productEnquiryForm");
    // const qty = document.getElementById("quantity").value;
    const productInput = document.getElementById("selectedProduct");
    const messageInput = document.getElementById("enquiryMessage");
    const statusText = document.getElementById("enquiryStatus");
    const sendBtn = document.getElementById("sendEnquiryBtn");

    if (!modal || !closeBtn || !form || !productInput || !messageInput) {
        console.error("Enquiry modal elements are missing. Check your HTML.");
        return;
    }

    // Open popup for all six product buttons
    document.querySelectorAll(".enquire-now-btn").forEach(button => {

        button.addEventListener("click", function () {

            const product = this.dataset.product;

            productInput.value = product;
            messageInput.value =
                `I want to learn more about ${product}`;

            if (statusText) {
                statusText.textContent = "";
            }

            modal.classList.add("active");
        });

    });

    // Close popup
    closeBtn.addEventListener("click", () => {
        modal.classList.remove("active");
    });

    // Close popup by clicking outside
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.remove("active");
        }
    });

    
    // Submit enquiry
    form.addEventListener("submit", async event => {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const email = document.getElementById("customerEmail").value.trim();
        const product = productInput.value;
        const qty = document.getElementById("quantity").value.trim();
        const message = messageInput.value.trim(); 

        if (!/^[0-9]{10}$/.test(phone)) {
            statusText.textContent = "Enter a valid 10-digit mobile number.";
            return;
        }


        const whatsappMessage =
            `New Product Enquiry\n\n` +
            `Name: ${name}\n` +
            `Mobile: ${phone}\n` +
            `Email: ${email}\n` +
            `Product: ${product}\n` +
            `Quantity: ${qty}\n` +
            `Message: ${message}`;

        const whatsappURL =
            `https://wa.me/919993398411?text=${encodeURIComponent(whatsappMessage)}`;

        const whatsappTab = window.open("about:blank", "_blank");

        sendBtn.disabled = true;
        sendBtn.textContent = "Sending...";

        try {

            // Requires your actual EmailJS credentials
            await emailjs.send(
                "YOUR_SERVICE_ID",
                "YOUR_TEMPLATE_ID",
                {
                    customer_name: name,
                    customer_phone: phone,
                    customer_email: email,
                    product_name: product,
                    enquiry_message: message,
                    reply_to: email
                }
            );

            statusText.textContent =
                "Email submitted successfully. Please send the WhatsApp message too.";

        } catch (error) {

            console.error("Email error:", error);

            statusText.textContent =
                "Email could not be sent. You can still send through WhatsApp.";

        } finally {

            if (whatsappTab) {
                whatsappTab.location.href = whatsappURL;
            } else {
                window.location.href = whatsappURL;
            }

            sendBtn.disabled = false;
            sendBtn.textContent = "Send Enquiry";
        }

    });

});

