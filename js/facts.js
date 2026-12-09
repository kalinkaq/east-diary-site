
fetch('data/facts.json')
    .then(response => {
        if (!response.ok) {
            throw new Error('Не удалось загрузить JSON');
        }
        return response.json();
    })
    .then(data => {
        const container = document.getElementById('facts-container');

        container.innerHTML = '';

        data.forEach(fact => {
            const card = document.createElement('article');
            card.className = 'info-card';

            const image = document.createElement('img');
            image.src = fact.image;
            image.alt = fact.title;

            const content = document.createElement('div');
            content.className = 'card-content';

            const country = document.createElement('span');
            country.className = 'card-label';
            country.textContent = fact.country;

            const title = document.createElement('h3');
            title.textContent = fact.title;

            const description = document.createElement('p');
            description.textContent = fact.description;

            content.append(country, title, description);
            card.append(image, content);
            container.append(card);
        });
    })
    .catch(error => {
        document.getElementById('facts-container').textContent =
            'Не удалось загрузить данные. Попробуйте обновить страницу.';
        console.error(error);
    });
