const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Close the mobile menu after selecting a section.
navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

// Product enquiry links open an email with the selected product pre-filled.
document.querySelectorAll('[data-product]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const product = link.dataset.product;
    const subject = encodeURIComponent(`Product enquiry: ${product}`);
    const body = encodeURIComponent(`Hello Lubotech Maxlife,\n\nI would like to know more about ${product}. Please share the product details, available pack sizes and pricing.\n\nThank you.`);
    window.location.href = `mailto:lubotechmaxlife@gmail.com?subject=${subject}&body=${body}`;
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
