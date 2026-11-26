const form = document.querySelector('.productForm');
const productList = document.querySelector('.productList');
const error = document.querySelector('.error');

form.addEventListener('submit', event => {
    event.preventDefault();

    error.textContent = '';

    const formData = new FormData(form);
    const name = formData.get('productName').trim();
    const weightValue = formData.get('productWeight');
    const distanceValue = formData.get('productDistance');
    const weight = +weightValue;
    const distance = +distanceValue;

    const required = [
        {
            invalid: name === '' || !/^[а-яёА-ЯЁa-zA-Z0-9\s-]+$/.test(name),
            textError: 'Введите корректное название товара!'
        },
        {
            invalid: weightValue === '' || isNaN(weight) || weight <= 0,
            textError: 'Введите корректный вес товара!'
        },
        {
            invalid: distanceValue === '' || isNaN(distance) || distance <= 0,
            textError: 'Введите корректное расстояние доставки!'
        }
    ];

    const invalidField = Object.values(required).find(field => field.invalid);

    if (invalidField) {
        error.textContent = invalidField.textError;
        return;
    }

    const price = weight * distance / 10;

    const row = document.createElement('tr');

    const values = [
        name,
        weight,
        distance,
        `${price.toFixed(2)} руб.`
    ];

    values.forEach(value => {
        const td = document.createElement('td');
        td.textContent = value;
        row.append(td);
    });

    productList.append(row);

    form.reset();
});
