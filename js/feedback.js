
const form = document.getElementById('feedback-form');

form.addEventListener('submit', function(event) {
    const rating = Number(form.elements.site_rating.value);

    if (rating < 1 || rating > 10) {
        event.preventDefault();
        alert('Пожалуйста, поставьте оценку от 1 до 10.');
    }
});
