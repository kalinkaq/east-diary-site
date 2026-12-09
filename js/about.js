
fetch('data/students.json')
    .then(response => {
        if (!response.ok) {
            throw new Error('Ошибка загрузки данных');
        }
        return response.json();
    })
    .then(data => {
        const student = data.student;
        const program = data.program;

        // Информация о студенте
        const studentContainer =
            document.getElementById('student-container');

        const profile = document.createElement('div');
        profile.className = 'profile-section';

        const photo = document.createElement('img');
        photo.src = student.photo;
        photo.alt = student.name;
        photo.className = 'profile-photo';

        const info = document.createElement('div');
        info.className = 'profile-info';

        const heading = document.createElement('h2');
        heading.textContent = student.name;

        const university = document.createElement('p');
        university.textContent = student.university;

        const programName = document.createElement('p');
        programName.textContent = 'Программа: ' + student.program;

        const email = document.createElement('p');
        email.textContent = 'Почта: ' + student.email;

        const links = document.createElement('div');
        links.className = 'profile-links';

        const work1 = document.createElement('a');
        work1.href = student.work1;
        work1.textContent = 'Контрольная работа №1';

        const work2 = document.createElement('a');
        work2.href = student.work2;
        work2.textContent = 'Контрольная работа №2';

        links.append(work1, work2);
        info.append(heading, university, programName, email, links);
        profile.append(photo, info);
        studentContainer.replaceChildren(profile);

        // Информация об образовательной программе
        const programContainer =
            document.getElementById('program-container');

        const programHeading = document.createElement('h2');
        programHeading.textContent = program.name;

        const description = document.createElement('p');
        description.textContent = program.description;

        const direction = document.createElement('p');
        direction.textContent = 'Направление: ' + program.direction;

        const institute = document.createElement('p');
        institute.textContent = program.institute;

        const languages = document.createElement('p');
        languages.textContent =
            'Языки: ' + program.languages.join(', ');

        const website = document.createElement('a');
        website.href = program.website;
        website.target = '_blank';
        website.rel = 'noopener noreferrer';
        website.textContent = 'Сайт образовательной программы →';

        programContainer.append(
            programHeading,
            description,
            direction,
            institute,
            languages,
            website
        );

        // Информация о руководителе и менеджере
        const staffContainer =
            document.getElementById('staff-container');

        data.staff.forEach(person => {
            const card = document.createElement('article');
            card.className = 'staff-card';

            const image = document.createElement('img');
            image.src = person.photo;
            image.alt = person.name;

            const content = document.createElement('div');
            content.className = 'card-content';

            const position = document.createElement('span');
            position.className = 'card-label';
            position.textContent = person.position;

            const name = document.createElement('h3');
            name.textContent = person.name;

            const email = document.createElement('p');
            email.textContent = 'Почта: ' + person.email;

            const website = document.createElement('a');
            website.href = person.website;
            website.target = '_blank';
            website.rel = 'noopener noreferrer';
            website.textContent = 'Личная страница на сайте ВШЭ →';

            content.append(position, name, email, website);
            card.append(image, content);
            staffContainer.append(card);
        });
    })
    .catch(error => {
        console.error(error);
        document.getElementById('student-container').textContent =
            'Не удалось загрузить информацию.';
    });