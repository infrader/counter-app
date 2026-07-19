document.addEventListener('DOMContentLoaded', function() {
    let counter = 0;
    const display = document.getElementById('counterDisplay');
    const btnPlus = document.getElementById('btnPlus');
    const btnMinus = document.getElementById('btnMinus');
    const msg = document.getElementById('extremeMessage');

    function updateUI() {
        display.textContent = counter;
        // Изменение цвета фона
        if (counter > 0) {
            display.style.backgroundColor = 'yellow';
        } else if (counter < 0) {
            display.style.backgroundColor = 'green';
        } else {
            display.style.backgroundColor = 'red';
        }

        // Блокировка кнопок
        btnPlus.disabled = (counter >= 10);
        btnMinus.disabled = (counter <= -10);

        // Сообщение об экстремуме
        if (counter === 10 || counter === -10) {
            msg.textContent = 'Вы достигли экстремального значения';
        } else {
            msg.textContent = '';
        }
    }

    btnPlus.addEventListener('click', function() {
        if (counter < 10) {
            counter++;
            updateUI();
        }
    });

    btnMinus.addEventListener('click', function() {
        if (counter > -10) {
            counter--;
            updateUI();
        }
    });

    updateUI(); // начальное состояние
});