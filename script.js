// Мобильное меню
document.querySelector('.burger').addEventListener('click', function() {
    document.querySelector('.nav-menu').classList.toggle('active');
    this.classList.toggle('active');
});

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-menu').classList.remove('active');
        document.querySelector('.burger').classList.remove('active');
    });
});

// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Данные уроков
const lessons = {
    html: {
        1: {
            title: "Что такое HTML?",
            content: `
                <div class="lesson-text">
                    <h3>Введение в HTML</h3>
                    <p>HTML (HyperText Markup Language) - это язык разметки, который используется для создания структуры веб-страниц. Представьте, что HTML - это скелет человека, а CSS - это одежда, JavaScript - мышцы, которые двигают этот скелет.</p>
                    
                    <div class="tip-box">
                        <i class="fas fa-lightbulb"></i>
                        <strong>Важно:</strong> HTML - это не язык программирования, а язык разметки. Он говорит браузеру, как отображать контент.
                    </div>
                    
                    <h3>Как работает HTML?</h3>
                    <p>Браузер читает HTML-код и преобразует его в визуальную страницу. Каждый элемент на странице создается с помощью тегов.</p>
                    
                    <h3>Пример простой HTML страницы:</h3>
                    <pre class="example-code">
&lt;!DOCTYPE html&gt;
&lt;html&gt;
    &lt;head&gt;
        &lt;title&gt;Моя первая страница&lt;/title&gt;
    &lt;/head&gt;
    &lt;body&gt;
        &lt;h1&gt;Привет, мир!&lt;/h1&gt;
        &lt;p&gt;Это мой первый сайт.&lt;/p&gt;
    &lt;/body&gt;
&lt;/html&gt;</pre>
                    
                    <h3>Разберем по частям:</h3>
                    <p><strong>&lt;!DOCTYPE html&gt;</strong> - говорит браузеру, что это HTML5 документ</p>
                    <p><strong>&lt;html&gt;</strong> - корневой элемент всей страницы</p>
                    <p><strong>&lt;head&gt;</strong> - содержит служебную информацию о странице</p>
                    <p><strong>&lt;body&gt;</strong> - содержит видимый контент страницы</p>
                    
                    <div class="task-box">
                        <i class="fas fa-tasks"></i>
                        <strong>Задание для практики:</strong> Создайте свой первый HTML файл и напишите в нем приветствие.
                    </div>
                </div>
            `
        },
        2: {
            title: "Структура HTML документа",
            content: `
                <div class="lesson-text">
                    <h3>Базовая структура</h3>
                    <p>Каждый HTML документ имеет обязательную структуру, которую нужно соблюдать.</p>
                    
                    <pre class="example-code">
&lt;!DOCTYPE html&gt;
&lt;html lang="ru"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
    &lt;title&gt;Заголовок страницы&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    Здесь будет контент страницы
&lt;/body&gt;
&lt;/html&gt;</pre>
                    
                    <h3>Элементы head:</h3>
                    <p><strong>&lt;meta charset="UTF-8"&gt;</strong> - указывает кодировку символов</p>
                    <p><strong>&lt;title&gt;</strong> - заголовок, который отображается во вкладке браузера</p>
                    
                    <div class="warning-box">
                        <i class="fas fa-exclamation-triangle"></i>
                        <strong>Важно:</strong> Всегда указывайте правильную кодировку, иначе текст может отображаться некорректно.
                    </div>
                </div>
            `
        },
        3: {
            title: "Заголовки и параграфы",
            content: `
                <div class="lesson-text">
                    <h3>Заголовки h1-h6</h3>
                    <p>HTML предоставляет 6 уровней заголовков, где h1 - самый важный, h6 - наименее важный.</p>
                    
                    <pre class="example-code">
&lt;h1&gt;Заголовок первого уровня&lt;/h1&gt;
&lt;h2&gt;Заголовок второго уровня&lt;/h2&gt;
&lt;h3&gt;Заголовок третьего уровня&lt;/h3&gt;
&lt;h4&gt;Заголовок четвертого уровня&lt;/h4&gt;
&lt;h5&gt;Заголовок пятого уровня&lt;/h5&gt;
&lt;h6&gt;Заголовок шестого уровня&lt;/h6&gt;</pre>
                    
                    <h3>Параграфы</h3>
                    <p>Для текста используется тег &lt;p&gt;</p>
                    
                    <pre class="example-code">
&lt;p&gt;Это обычный параграф текста. Он может содержать много строк и автоматически переносится браузером.&lt;/p&gt;

&lt;p&gt;А это еще один параграф. Между параграфами автоматически добавляется отступ.&lt;/p&gt;</pre>
                    
                    <h3>Перенос строки</h3>
                    <p>Для переноса строки без создания нового параграфа используйте &lt;br&gt;</p>
                    
                    <pre class="example-code">
&lt;p&gt;Это первая строка&lt;br&gt;
А это вторая строка в том же параграфе&lt;/p&gt;</pre>
                    
                    <div class="tip-box">
                        <i class="fas fa-lightbulb"></i>
                        <strong>Совет:</strong> На странице должен быть только один тег h1 - это важно для SEO.
                    </div>
                </div>
            `
        },
        4: {
            title: "Ссылки и изображения",
            content: `
                <div class="lesson-text">
                    <h3>Создание ссылок</h3>
                    <p>Тег &lt;a&gt; создает гиперссылку на другую страницу или ресурс.</p>
                    
                    <pre class="example-code">
&lt;a href="https://google.com"&gt;Перейти на Google&lt;/a&gt;

&lt;a href="page2.html"&gt;Внутренняя ссылка&lt;/a&gt;

&lt;a href="#section1"&gt;Якорь на секцию&lt;/a&gt;

&lt;a href="mailto:email@example.com"&gt;Отправить письмо&lt;/a&gt;</pre>
                    
                    <h3>Атрибуты ссылок</h3>
                    <p><strong>target="_blank"</strong> - открывает ссылку в новой вкладке</p>
                    
                    <pre class="example-code">
&lt;a href="https://google.com" target="_blank"&gt;
    Google в новой вкладке
&lt;/a&gt;</pre>
                    
                    <h3>Добавление изображений</h3>
                    <p>Тег &lt;img&gt; вставляет изображение на страницу.</p>
                    
                    <pre class="example-code">
&lt;img src="cat.jpg" alt="Милый котик"&gt;

&lt;img src="https://example.com/image.jpg" 
     alt="Описание картинки" 
     width="300" 
     height="200"&gt;</pre>
                    
                    <div class="warning-box">
                        <i class="fas fa-exclamation-triangle"></i>
                        <strong>Важно:</strong> Всегда добавляйте атрибут alt к изображениям - это помогает поисковикам и людям с ограниченными возможностями.
                    </div>
                </div>
            `
        },
        5: {
            title: "Списки и таблицы",
            content: `
                <div class="lesson-text">
                    <h3>Маркированные списки</h3>
                    <pre class="example-code">
&lt;ul&gt;
    &lt;li&gt;Первый пункт&lt;/li&gt;
    &lt;li&gt;Второй пункт&lt;/li&gt;
    &lt;li&gt;Третий пункт&lt;/li&gt;
&lt;/ul&gt;</pre>
                    
                    <h3>Нумерованные списки</h3>
                    <pre class="example-code">
&lt;ol&gt;
    &lt;li&gt;Шаг первый&lt;/li&gt;
    &lt;li&gt;Шаг второй&lt;/li&gt;
    &lt;li&gt;Шаг третий&lt;/li&gt;
&lt;/ol&gt;</pre>
                    
                    <h3>Создание таблиц</h3>
                    <pre class="example-code">
&lt;table&gt;
    &lt;tr&gt;
        &lt;th&gt;Имя&lt;/th&gt;
        &lt;th&gt;Возраст&lt;/th&gt;
        &lt;th&gt;Город&lt;/th&gt;
    &lt;/tr&gt;
    &lt;tr&gt;
        &lt;td&gt;Анна&lt;/td&gt;
        &lt;td&gt;25&lt;/td&gt;
        &lt;td&gt;Москва&lt;/td&gt;
    &lt;/tr&gt;
    &lt;tr&gt;
        &lt;td&gt;Иван&lt;/td&gt;
        &lt;td&gt;30&lt;/td&gt;
        &lt;td&gt;СПб&lt;/td&gt;
    &lt;/tr&gt;
&lt;/table&gt;</pre>
                    
                    <p><strong>&lt;tr&gt;</strong> - строка таблицы</p>
                    <p><strong>&lt;th&gt;</strong> - заголовок столбца</p>
                    <p><strong>&lt;td&gt;</strong> - ячейка с данными</p>
                </div>
            `
        }
    },
    css: {
        1: {
            title: "Введение в CSS",
            content: `
                <div class="lesson-text">
                    <h3>Что такое CSS?</h3>
                    <p>CSS (Cascading Style Sheets) - это язык таблиц стилей, который отвечает за внешний вид веб-страницы. Если HTML - это скелет, то CSS - это одежда, макияж и прическа.</p>
                    
                    <h3>Три способа подключения CSS:</h3>
                    
                    <h4>1. Встроенные стили (inline)</h4>
                    <pre class="example-code">
&lt;p style="color: red; font-size: 20px;"&gt;
    Красный текст
&lt;/p&gt;</pre>
                    
                    <h4>2. Внутренние стили (internal)</h4>
                    <pre class="example-code">
&lt;head&gt;
    &lt;style&gt;
        p {
            color: blue;
            font-size: 16px;
        }
    &lt;/style&gt;
&lt;/head&gt;</pre>
                    
                    <h4>3. Внешние стили (external)</h4>
                    <pre class="example-code">
&lt;head&gt;
    &lt;link rel="stylesheet" href="style.css"&gt;
&lt;/head&gt;</pre>
                    
                    <div class="tip-box">
                        <i class="fas fa-lightbulb"></i>
                        <strong>Совет:</strong> Лучше использовать внешние стили - так код чище и легче поддерживать.
                    </div>
                </div>
            `
        },
        2: {
            title: "Селекторы в CSS",
            content: `
                <div class="lesson-text">
                    <h3>Что такое селекторы?</h3>
                    <p>Селекторы определяют, к каким элементам применять стили.</p>
                    
                    <h3>Основные типы селекторов:</h3>
                    
                    <h4>1. Селектор по тегу</h4>
                    <pre class="example-code">
p {
    color: black;
}

h1 {
    font-size: 24px;
}</pre>
                    
                    <h4>2. Селектор по классу</h4>
                    <pre class="example-code">
.text-red {
    color: red;
}

.button {
    background: blue;
    color: white;
}</pre>
                    
                    <p>В HTML:</p>
                    <pre class="example-code">
&lt;p class="text-red"&gt;Красный текст&lt;/p&gt;
&lt;button class="button"&gt;Кнопка&lt;/button&gt;</pre>
                    
                    <h4>3. Селектор по id</h4>
                    <pre class="example-code">
#header {
    background: black;
    color: white;
}</pre>
                    
                    <div class="warning-box">
                        <i class="fas fa-exclamation-triangle"></i>
                        <strong>Важно:</strong> id должен быть уникальным на странице, а классы можно использовать многократно.
                    </div>
                </div>
            `
        },
        3: {
            title: "Цвета и фон",
            content: `
                <div class="lesson-text">
                    <h3>Способы задания цветов</h3>
                    
                    <h4>По названию:</h4>
                    <pre class="example-code">
color: red;
color: blue;
color: green;</pre>
                    
                    <h4>HEX код:</h4>
                    <pre class="example-code">
color: #ff0000;  /* красный */
color: #00ff00;  /* зеленый */
color: #0000ff;  /* синий */</pre>
                    
                    <h4>RGB:</h4>
                    <pre class="example-code">
color: rgb(255, 0, 0);    /* красный */
color: rgb(0, 255, 0);    /* зеленый */
color: rgba(0, 0, 255, 0.5); /* полупрозрачный синий */</pre>
                    
                    <h3>Фоновые свойства</h3>
                    <pre class="example-code">
div {
    background-color: #f0f0f0;
    background-image: url('image.jpg');
    background-size: cover;
    background-position: center;
}</pre>
                    
                    <h3>Градиенты</h3>
                    <pre class="example-code">
.button {
    background: linear-gradient(to right, red, blue);
}

.circle {
    background: radial-gradient(circle, yellow, orange);
}</pre>
                </div>
            `
        }
    },
    js: {
        1: {
            title: "Основы JavaScript",
            content: `
                <div class="lesson-text">
                    <h3>Что такое JavaScript?</h3>
                    <p>JavaScript - это язык программирования, который делает веб-страницы интерактивными. Он может реагировать на действия пользователя, изменять содержимое страницы, общаться с сервером.</p>
                    
                    <h3>Где писать JavaScript?</h3>
                    
                    <h4>В HTML:</h4>
                    <pre class="example-code">
&lt;script&gt;
    alert('Привет, мир!');
&lt;/script&gt;</pre>
                    
                    <h4>В отдельном файле:</h4>
                    <pre class="example-code">
&lt;script src="script.js"&gt;&lt;/script&gt;</pre>
                    
                    <h3>Ваш первый код</h3>
                    <pre class="example-code">
// Вывод сообщения
alert('Добро пожаловать!');

// Вывод в консоль (для разработчиков)
console.log('Привет, консоль!');

// Запрос данных у пользователя
let name = prompt('Как вас зовут?');
alert('Привет, ' + name);</pre>
                    
                    <div class="task-box">
                        <i class="fas fa-tasks"></i>
                        <strong>Задание:</strong> Напишите код, который спрашивает имя пользователя и выводит приветствие.
                    </div>
                </div>
            `
        },
        2: {
            title: "Переменные",
            content: `
                <div class="lesson-text">
                    <h3>Что такое переменные?</h3>
                    <p>Переменные - это контейнеры для хранения данных. Представьте их как коробочки с наклейками.</p>
                    
                    <h3>Объявление переменных</h3>
                    <pre class="example-code">
// let - переменная, которую можно изменить
let age = 25;
age = 26; // можно изменить

// const - постоянная, нельзя изменить
const PI = 3.14;
// PI = 3; // Ошибка!

// var - старый способ (лучше не использовать)
var old = 'устаревший';</pre>
                    
                    <h3>Правила именования</h3>
                    <pre class="example-code">
// Можно использовать буквы, цифры, $, _
let userName = 'Иван';
let user_age = 30;
let $element = 'деньги';
let _hidden = 'скрыто';

// Нельзя начинать с цифры
// let 1user = 'ошибка';

// Нельзя использовать пробелы
// let user name = 'ошибка';</pre>
                    
                    <div class="tip-box">
                        <i class="fas fa-lightbulb"></i>
                        <strong>Совет:</strong> Всегда используйте const, если значение не будет меняться. Это делает код понятнее.
                    </div>
                </div>
            `
        },
        3: {
            title: "Типы данных",
            content: `
                <div class="lesson-text">
                    <h3>Основные типы данных</h3>
                    
                    <h4>Числа (number)</h4>
                    <pre class="example-code">
let age = 25;
let price = 99.99;
let temperature = -10;</pre>
                    
                    <h4>Строки (string)</h4>
                    <pre class="example-code">
let name = 'Иван';
let city = "Москва";
let message = \`Привет, \${name}!\`; // шаблонная строка</pre>
                    
                    <h4>Булевы значения (boolean)</h4>
                    <pre class="example-code">
let isStudent = true;
let isAdult = false;</pre>
                    
                    <h4>Специальные значения</h4>
                    <pre class="example-code">
let nothing = null;       // пусто
let notDefined = undefined; // не определено</pre>
                    
                    <h3>Проверка типа</h3>
                    <pre class="example-code">
typeof 42;        // "number"
typeof 'hello';   // "string"
typeof true;      // "boolean"
typeof undefined; // "undefined"</pre>
                    
                    <div class="warning-box">
                        <i class="fas fa-exclamation-triangle"></i>
                        <strong>Запомните:</strong> typeof null возвращает "object" - это известная ошибка JavaScript.
                    </div>
                </div>
            `
        },
        4: {
            title: "Условные операторы",
            content: `
                <div class="lesson-text">
                    <h3>Условия в программировании</h3>
                    <p>Условные операторы позволяют выполнять разный код в зависимости от условий.</p>
                    
                    <h3>Оператор if</h3>
                    <pre class="example-code">
let age = 18;

if (age >= 18) {
    console.log('Вы совершеннолетний');
}</pre>
                    
                    <h3>if...else</h3>
                    <pre class="example-code">
let temperature = 25;

if (temperature > 20) {
    console.log('На улице тепло');
} else {
    console.log('На улице прохладно');
}</pre>
                    
                    <h3>if...else if...else</h3>
                    <pre class="example-code">
let score = 85;

if (score >= 90) {
    console.log('Отлично!');
} else if (score >= 75) {
    console.log('Хорошо');
} else if (score >= 60) {
    console.log('Удовлетворительно');
} else {
    console.log('Нужно подтянуть знания');
}</pre>
                    
                    <h3>Тернарный оператор</h3>
                    <pre class="example-code">
let age = 20;
let status = age >= 18 ? 'взрослый' : 'ребенок';
console.log(status); // 'взрослый'</pre>
                    
                    <div class="task-box">
                        <i class="fas fa-tasks"></i>
                        <strong>Задание:</strong> Напишите программу, которая проверяет, можно ли человеку голосовать (возраст >= 18).
                    </div>
                </div>
            `
        },
        5: {
            title: "Циклы",
            content: `
                <div class="lesson-text">
                    <h3>Зачем нужны циклы?</h3>
                    <p>Циклы позволяют повторять действия много раз без дублирования кода.</p>
                    
                    <h3>Цикл for</h3>
                    <pre class="example-code">
// Счет от 1 до 5
for (let i = 1; i <= 5; i++) {
    console.log('Шаг номер ' + i);
}</pre>
                    
                    <h3>Цикл while</h3>
                    <pre class="example-code">
let count = 1;
while (count <= 5) {
    console.log('Счет: ' + count);
    count++;
}</pre>
                    
                    <h3>Цикл do...while</h3>
                    <pre class="example-code">
let number = 1;
do {
    console.log('Число: ' + number);
    number++;
} while (number <= 3);</pre>
                    
                    <h3>Проход по массиву</h3>
                    <pre class="example-code">
let fruits = ['яблоко', 'банан', 'апельсин'];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Современный способ
for (let fruit of fruits) {
    console.log(fruit);
}</pre>
                    
                    <div class="tip-box">
                        <i class="fas fa-lightbulb"></i>
                        <strong>Совет:</strong> Будьте осторожны с бесконечными циклами - они могут "повесить" страницу!
                    </div>
                </div>
            `
        }
    }
};

// Функция показа урока
function showLesson(language, lessonNumber) {
    const modal = document.getElementById('lessonModal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    
    const lesson = lessons[language]?.[lessonNumber];
    
    if (lesson) {
        modalTitle.textContent = `${language.toUpperCase()}: ${lesson.title}`;
        modalBody.innerHTML = lesson.content + getNavigationButtons(language, lessonNumber);
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Навигация между уроками
function getNavigationButtons(language, currentLesson) {
    const totalLessons = Object.keys(lessons[language]).length;
    const prevLesson = currentLesson > 1 ? currentLesson - 1 : null;
    const nextLesson = currentLesson < totalLessons ? currentLesson + 1 : null;
    
    let buttons = '<div class="lesson-navigation">';
    
    if (prevLesson) {
        buttons += `<button class="nav-btn" onclick="showLesson('${language}', ${prevLesson})">
            <i class="fas fa-arrow-left"></i> Предыдущий урок
        </button>`;
    } else {
        buttons += '<div></div>';
    }
    
    if (nextLesson) {
        buttons += `<button class="nav-btn" onclick="showLesson('${language}', ${nextLesson})">
            Следующий урок <i class="fas fa-arrow-right"></i>
        </button>`;
    } else {
        buttons += '<div></div>';
    }
    
    buttons += '</div>';
    return buttons;
}

// Закрытие модального окна
document.querySelector('.close-modal').addEventListener('click', function() {
    document.getElementById('lessonModal').style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Закрытие по клику вне окна
window.addEventListener('click', function(event) {
    const modal = document.getElementById('lessonModal');
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Закрытие по ESC
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        document.getElementById('lessonModal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});