
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

const navigationLinks = document.querySelectorAll('.navigation a');

navigationLinks.forEach(link => {
    if (link.dataset.page === currentPage) {
        link.classList.add('active');
    }
});
