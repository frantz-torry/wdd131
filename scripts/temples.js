const menuButton = document.querySelector('#menuButton');
const navMenu = document.querySelector('#navMenu');

menuButton.addEventListener('click', () => {

    navMenu.classList.toggle('show');

    if (navMenu.classList.contains('show')) {
        menuButton.textContent = '✕';
        menuButton.setAttribute('aria-label', 'Close navigation menu');
        menuButton.setAttribute('aria-expanded', 'true');
    } else {
        menuButton.textContent = '☰';
        menuButton.setAttribute('aria-label', 'Open navigation menu');
        menuButton.setAttribute('aria-expanded', 'false');
    }

});


const navLinks = document.querySelectorAll('#navMenu a');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show');
        menuButton.textContent = '☰';
        menuButton.setAttribute('aria-label', 'Open navigation menu');
        menuButton.setAttribute('aria-expanded', 'false');
    });
});


const currentYear = new Date().getFullYear();

document.querySelector('#currentyear').textContent = currentYear;


document.querySelector('#lastModified').textContent =
    document.lastModified;
