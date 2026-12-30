// Бурге
const header = document.querySelector('.header');
document.querySelector('.burger').addEventListener('click', () => {
    header.classList.toggle('header--open');
});
document.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', () => header.classList.remove('header--open'));
});

// тймер
const timer = document.querySelector('.timer');
const end = Date.now() + ((18 * 24 + 18) * 60 + 18) * 60000 + 18000;
const pad = (n) => String(n).padStart(2, '0');

setInterval(() => {
    const left = Math.max(0, Math.floor((end - Date.now()) / 1000));
    timer.querySelector('[data-timer="days"]').textContent = pad(Math.floor(left / 86400));
    timer.querySelector('[data-timer="hours"]').textContent = pad(Math.floor(left / 3600) % 24);
    timer.querySelector('[data-timer="minutes"]').textContent = pad(Math.floor(left / 60) % 60);
    timer.querySelector('[data-timer="seconds"]').textContent = pad(left % 60);
}, 1000);
