const talkButton = document.querySelector('.talking');
const contacto = document.getElementById('cto');

if (talkButton && contacto) {
    talkButton.addEventListener('click', () => {
    contacto.classList.add('highlight');

    setTimeout(() => {
    contacto.classList.remove('highlight');
    }, 1500);
});
}

const externalLinks = document.querySelectorAll('a[target="_blank"]');

externalLinks.forEach(link => {
    link.addEventListener('click', () => {
    console.log('Redirigiendo a:', link.href);
});
});
