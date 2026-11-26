const form = document.querySelector('.surveyForm');
const rating = document.querySelector('.rating');
const ratingValue = document.querySelector('.ratingValue');
const nameError = document.querySelector('.nameError');
const emailError = document.querySelector('.emailError');
const result = document.querySelector('.result');

rating.addEventListener('input', () => {
    ratingValue.textContent = rating.value;
});

form.addEventListener('submit', event => {
    event.preventDefault();

    nameError.textContent = '';
    emailError.textContent = '';

    const formData = new FormData(form);
    const name = formData.get('userName').trim();
    const email = formData.get('userEmail').trim();

    const required = [
        {
            value: name,
            errorElement: nameError,
            textError: 'Введите имя пользователя!'
        },
        {
            value: email,
            errorElement: emailError,
            textError: 'Введите Email!'
        }
    ];

    const emptyField = Object.values(required).find(field => field.value === '');

    if (emptyField) {
        emptyField.errorElement.textContent = emptyField.textError;
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.textContent = 'Введите корректный Email!';
        return;
    }

    const gender = formData.get('gender');
    const interests = formData.getAll('interest');
    const ratingValue = formData.get('rating');
    const comments = formData.get('comments').trim();

    result.innerHTML = '';

    const title = document.createElement('h2');
    title.textContent = 'Результаты опроса';
    result.append(title);

    const nameText = document.createElement('p');
    nameText.textContent = `Имя пользователя: ${name}`;
    result.append(nameText);

    const emailText = document.createElement('p');
    emailText.textContent = `Email: ${email}`;
    result.append(emailText);

    const genderText = document.createElement('p');
    genderText.textContent = `Пол: ${gender || 'Не указан'}`;
    result.append(genderText);

    const serviceRating = document.createElement('p');
    serviceRating.textContent = `Оценка сервиса: ${ratingValue}`;
    result.append(serviceRating);

    const interestsText = document.createElement('p');
    interestsText.textContent = `Интересы: ${interests.length ? interests.join(', ') : 'Не выбраны'}`;
    result.append(interestsText);

    const commentsText = document.createElement('p');
    commentsText.textContent = `Дополнительные комментарии: ${comments || 'Нет'}`;
    result.append(commentsText);
});
