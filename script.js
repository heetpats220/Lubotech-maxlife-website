// const menuButton = document.querySelector('.menu-toggle');
// const navigation = document.querySelector('.main-nav');

// menuButton.addEventListener('click', () => {
//   const isOpen = navigation.classList.toggle('open');
//   menuButton.setAttribute('aria-expanded', String(isOpen));
//   menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
// });

// // Close the mobile menu after selecting a section.
// navigation.querySelectorAll('a').forEach((link) => {
//   link.addEventListener('click', () => {
//     navigation.classList.remove('open');
//     menuButton.setAttribute('aria-expanded', 'false');
//     menuButton.setAttribute('aria-label', 'Open navigation');
//   });
// });

// // Product enquiry links open an email with the selected product pre-filled.
// document.querySelectorAll('[data-product]').forEach((link) => {
//   link.addEventListener('click', (event) => {
//     event.preventDefault();
//     const product = link.dataset.product;
//     const subject = encodeURIComponent(`Product enquiry: ${product}`);
//     const body = encodeURIComponent(`Hello Lubotech Maxlife,\n\nI would like to know more about ${product}. Please share the product details, available pack sizes and pricing.\n\nThank you.`);
//     window.location.href = `mailto:lubotechmaxlife@gmail.com?subject=${subject}&body=${body}`;
//   });
// });

// document.getElementById('year').textContent = new Date().getFullYear();


// const modal = document.getElementById("enquiryModal");
// const closeBtn = document.getElementById("closeEnquiry");
// const form = document.getElementById("productEnquiryForm");

// const productInput = document.getElementById("selectedProduct");
// const messageInput = document.getElementById("enquiryMessage");
// const statusText = document.getElementById("enquiryStatus");
// const sendBtn = document.getElementById("sendEnquiryBtn");

// // Open popup and fill product details
// document.querySelectorAll(".enquire-now-btn").forEach(button => {
//   button.addEventListener("click", () => {
//     const product = button.dataset.product;

//     productInput.value = product;
//     messageInput.value = `I want to learn more about ${product}`;

//     statusText.textContent = "";
//     modal.classList.add("active");
//   });
// });

// // Close popup
// closeBtn.addEventListener("click", () => {
//   modal.classList.remove("active");
// });

// modal.addEventListener("click", event => {
//   if (event.target === modal) {
//     modal.classList.remove("active");
//   }
// });

// // Submit enquiry
// form.addEventListener("submit", async event => {
//   event.preventDefault();

//   const name = document.getElementById("customerName").value.trim();
//   const phone = document.getElementById("customerPhone").value.trim();
//   const email = document.getElementById("customerEmail").value.trim();
//   const product = productInput.value;
//   const message = messageInput.value.trim();

//   if (!/^[0-9]{10}$/.test(phone)) {
//     statusText.textContent = "Please enter a valid 10-digit mobile number.";
//     return;
//   }

//   // Open a WhatsApp tab during the user click to avoid popup blocking
//   const whatsappTab = window.open("about:blank", "_blank");

//   sendBtn.disabled = true;
//   sendBtn.textContent = "Sending...";
//   statusText.textContent = "Submitting your enquiry...";

//   const whatsappMessage =
//     `New Product Enquiry\n\n` +
//     `Name: ${name}\n` +
//     `Mobile: ${phone}\n` +
//     `Email: ${email}\n` +
//     `Product: ${product}\n` +
//     `Message: ${message}`;

//   const whatsappURL =
//     `https://wa.me/919993398411?text=${encodeURIComponent(whatsappMessage)}`;

//   try {
//     // EmailJS sends the enquiry to the company email
//     await emailjs.send(
//       "YOUR_SERVICE_ID",
//       "YOUR_TEMPLATE_ID",
//       {
//         customer_name: name,
//         customer_phone: phone,
//         customer_email: email,
//         product_name: product,
//         enquiry_message: message,
//         reply_to: email
//       }
//     );

//     statusText.textContent =
//       "Email enquiry submitted. Please send the WhatsApp message too.";

//     // WhatsApp opens with the enquiry already filled in.
//     // The visitor must press Send in WhatsApp.
//     if (whatsappTab) {
//       whatsappTab.location.href = whatsappURL;
//     } else {
//       window.location.href = whatsappURL;
//     }

//     form.reset();

//   } catch (error) {
//     console.error("Email error:", error);

//     statusText.textContent =
//       "Email could not be sent. You can still send your enquiry through WhatsApp.";

//     if (whatsappTab) {
//       whatsappTab.location.href = whatsappURL;
//     } else {
//       window.location.href = whatsappURL;
//     }

//   } finally {
//     sendBtn.disabled = false;
//     sendBtn.textContent = "Send Enquiry";
//   }
// });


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

