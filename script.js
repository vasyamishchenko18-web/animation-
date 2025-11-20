let pos = 0;                // Поточна позиція квадрата
let interval = null;        // ID інтервалу

const box = document.getElementById("box");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

// Старт анімації
startBtn.onclick = function () {
    if (!interval) {    // Не створювати нові інтервали, якщо вже працює
        interval = setInterval(moveBox, 10);
    }
};

// Зупинка анімації
stopBtn.onclick = function () {
    clearInterval(interval);
    interval = null;    // Щоб можна було стартувати знову
};

// Скидання позиції
resetBtn.onclick = function () {
    clearInterval(interval);
    interval = null;
    pos = 0;
    box.style.left = pos + "px";
};

// Функція руху
function moveBox() {
    pos++;
    box.style.left = pos + "px";

    if (pos >= 300) {       // коли доходить до краю — назад
        pos = 0;
    }
}
