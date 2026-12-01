<h1 align="center">DRONES</h1>

<hr>

<p>Backend частина вебзастосунку інтернет-магазину DRONES, призначеного для перегляду та придбання дронів, тепловізорів та супутніх товарів.</p>

<ul>
    <li>Каталог товарів із можливістю фільтрації та сортування.</li>
    <li>Реєстрація, авторизація та зміна пароля користувача.</li>
    <li>Особистий кабінет користувача.</li>
    <li>Перегляд популярних товарів.</li>
    <li>Збереження та редагування адрес доставки.</li>
    <li>Кошик із можливістю додавання, видалення та зміни кількості товарів.</li>
    <li>Оформлення замовлень.</li>
</ul>

<hr>

<h2>Зміст:</h2>

<ul>
    <li><a href="#team">Команда</a></li>
    <li><a href="#structure">Структура проєкту</a></li>
    <li><a href="#technologies">Технології</a></li>
    <li><a href="#database">База даних</a></li>
    <li><a href="#api">API</a></li>
    <li><a href="#team-rules">Правила командної роботи</a></li>
    <li><a href="#start-project">Запуск проєкту</a></li>
    <li><a href="#prisma">Робота з Prisma</a></li>
    <li><a href="#conclusions">Висновки</a></li>
</ul>

<hr>

<h2 id="structure">Структура проєкту</h2>

<h3 id="files">Файлова структура</h3>

<p>Backend проєкту побудований за модульним принципом. Кожен функціональний модуль відповідає за окрему частину застосунку. Структура розділяє маршрутизацію, обробку запитів, бізнес-логіку та взаємодію з базою даних.</p>

<pre><code>drones-api/
│
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── src/
│   ├── app.ts
│   ├── server.ts
│   │
│   ├── config/
│   │   └── config.ts
│   │
│   ├── database/
│   │   └── prisma.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.router.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   └── auth.validation.ts
│   │   │
│   │   ├── users/
│   │   │   ├── users.router.ts
│   │   │   ├── users.controller.ts
│   │   │   ├── users.service.ts
│   │   │   └── users.validation.ts
│   │   │
│   │   ├── categories/
│   │   │   ├── categories.router.ts
│   │   │   ├── categories.controller.ts
│   │   │   ├── categories.service.ts
│   │   │   └── categories.validation.ts
│   │   │
│   │   ├── drones/
│   │   │   ├── drones.router.ts
│   │   │   ├── drones.controller.ts
│   │   │   ├── drones.service.ts
│   │   │   └── drones.validation.ts
│   │   │
│   │   └── addresses/
│   │       ├── addresses.router.ts
│   │       ├── addresses.controller.ts
│   │       ├── addresses.service.ts
│   │       └── addresses.validation.ts
│   │
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   └── error.middleware.ts
│   │
│   ├── utils/
│   │   └── helpers.ts
│   │
│   └── types/
│       └── index.ts
│
├── .env
├── .env.example
├── .gitignore
├── biome.json
├── package.json
├── package-lock.json
└── tsconfig.json</code></pre>

<p>Призначення основних папок та файлів:</p>

<ul>
    <li><b>drones-api</b> — коренева папка Backend-проєкту.</li>
    <li><b>prisma</b> — Prisma Schema та міграції бази даних.</li>
    <li><b>config</b> — конфігурація застосунку та перевірка змінних середовища.</li>
    <li><b>database</b> — підключення та взаємодія з базою даних.</li>
    <li><b>modules</b> — функціональні модулі застосунку: авторизація, користувачі, категорії, дрони та адреси.</li>
    <li><b>routers</b> — визначення маршрутів API для кожного модуля.</li>
    <li><b>controllers</b> — обробка HTTP-запитів та формування відповідей.</li>
    <li><b>services</b> — реалізація основної бізнес-логіки.</li>
    <li><b>validation</b> — перевірка отриманих даних.</li>
    <li><b>middleware</b> — проміжна обробка запитів, авторизація та обробка помилок.</li>
    <li><b>utils</b> — спільні допоміжні функції.</li>
    <li><b>types</b> — спільні TypeScript-типи.</li>
    <li><b>app.ts</b> — налаштування Express, middleware та маршрутів.</li>
    <li><b>server.ts</b> — запуск HTTP-сервера.</li>
    <li><b>config.ts</b> — завантаження та перевірка конфігурації.</li>
    <li><b>.env</b> — конфіденційні змінні середовища.</li>
    <li><b>.env.example</b> — приклад необхідних змінних без секретних значень.</li>
    <li><b>biome.json</b> — налаштування форматування та перевірки коду.</li>
</ul>

<hr>

<h2 id="technologies">Технології</h2>

<p>У Backend-частині проєкту використовуються:</p>

<ul>
    <li><b>Node.js</b> — середовище виконання JavaScript.</li>
    <li><b>Express</b> — вебфреймворк для створення REST API.</li>
    <li><b>TypeScript</b> — мова програмування з підтримкою статичної типізації.</li>
    <li><b>Prisma ORM</b> — взаємодія з базою даних, опис моделей та керування міграціями.</li>
    <li><b>Biome</b> — форматування та перевірка якості коду.</li>
    <li><b>dotenv</b> — завантаження змінних середовища з файлу .env.</li>
    <li><b>CORS</b> — налаштування доступу між різними джерелами.</li>
    <li><b>cookie-parser</b> — обробка cookie-файлів.</li>
</ul>

<hr>

<h2 id="database">База даних</h2>

<p>Для зберігання інформації використовується реляційна база даних. Взаємодія з нею здійснюється за допомогою Prisma ORM.</p>

<p>База даних містить чотири основні моделі:</p>

<ul>
    <li><b>User</b> — зберігає інформацію про користувачів: ідентифікатор, електронну пошту, ім'я та хеш пароля.</li>
    <li><b>Category</b> — містить категорії товарів, їхні назви та описи.</li>
    <li><b>Drone</b> — зберігає інформацію про товари: назву, опис, ціну, кількість, знижку, характеристики та категорію.</li>
    <li><b>Adress</b> — містить адреси доставки користувачів: місто, вулицю, номер будинку, квартири та інші необхідні дані.</li>
</ul>

<h3>Зв'язки між моделями</h3>

<ul>
    <li><b>User — Adress:</b> один до багатьох. Один користувач може мати декілька збережених адрес.</li>
    <li><b>Category — Drone:</b> один до багатьох. Одна категорія може містити декілька товарів.</li>
</ul>

<p>Для зв'язків використовуються первинні ключі (Primary Key) та зовнішні ключі (Foreign Key). Електронна пошта користувача повинна бути унікальною. Для обов'язкових полів використовуються обмеження NOT NULL.</p>

<p>Видалення користувача та категорії повинно враховувати пов'язані записи. Для цього в Prisma визначаються відповідні правила поведінки зв'язків, наприклад Restrict або Cascade, залежно від призначення даних.</p>

<img src="static_for_readme/db_structure.png" alt="Структура бази даних">

<p><a href="https://www.figma.com/board/pJv8eBd4SshA0qEWxV0x9a/Untitled?node-id=0-1&t=TuH8PA85ZjRvbTIx-1">Посилання на структуру бази даних</a></p>

<p><b>Примітка:</b> кошик може зберігатися на Frontend без створення додаткових моделей. Якщо потрібно зберігати оформлені замовлення та історію покупок на Backend, у майбутньому необхідно буде погодити з ментором додаткові моделі для замовлень і товарів у замовленні.</p>

<hr>

<h2 id="api">API</h2>

<p>Backend надаватиме REST API для взаємодії з Frontend. Основні групи маршрутів:</p>

<table border="1" cellpadding="6" cellspacing="0">
    <tr>
        <th>Метод</th>
        <th>Маршрут</th>
        <th>Призначення</th>
    </tr>
    <tr>
        <td>POST</td>
        <td>/api/auth/register</td>
        <td>Реєстрація користувача</td>
    </tr>
    <tr>
        <td>POST</td>
        <td>/api/auth/login</td>
        <td>Авторизація користувача</td>
    </tr>
    <tr>
        <td>POST</td>
        <td>/api/auth/logout</td>
        <td>Вихід з облікового запису</td>
    </tr>
    <tr>
        <td>PATCH</td>
        <td>/api/auth/password</td>
        <td>Зміна пароля</td>
    </tr>
    <tr>
        <td>GET</td>
        <td>/api/users/me</td>
        <td>Отримання інформації про користувача</td>
    </tr>
    <tr>
        <td>PATCH</td>
        <td>/api/users/me</td>
        <td>Редагування профілю</td>
    </tr>
    <tr>
        <td>GET</td>
        <td>/api/categories</td>
        <td>Отримання списку категорій</td>
    </tr>
    <tr>
        <td>GET</td>
        <td>/api/drones</td>
        <td>Отримання каталогу дронів</td>
    </tr>
    <tr>
        <td>GET</td>
        <td>/api/drones/:id</td>
        <td>Отримання інформації про конкретний товар</td>
    </tr>
    <tr>
        <td>GET</td>
        <td>/api/drones/popular</td>
        <td>Отримання популярних товарів</td>
    </tr>
    <tr>
        <td>GET</td>
        <td>/api/addresses</td>
        <td>Отримання адрес користувача</td>
    </tr>
    <tr>
        <td>POST</td>
        <td>/api/addresses</td>
        <td>Додавання адреси</td>
    </tr>
    <tr>
        <td>PATCH</td>
        <td>/api/addresses/:id</td>
        <td>Редагування адреси</td>
    </tr>
    <tr>
        <td>DELETE</td>
        <td>/api/addresses/:id</td>
        <td>Видалення адреси</td>
    </tr>
</table>

<p>Для отримання каталогу передбачена можливість використання параметрів запиту для фільтрації, сортування та пошуку товарів.</p>

<p>Перелік маршрутів описує заплановану функціональність API та може змінюватися під час реалізації.</p>

<hr>

<h2 id="team">Команда</h2>

<ul>
    <li><a href="https://github.com/PolynkoPolina">Полинько Поліна</a> — тімлідер, головна розробниця.</li>
    <li><a href="https://github.com/GeorgeGrod">Георгій Гродський</a> — розробник.</li>
    <li><a href="https://github.com/OlehNedilko">Олег Неділько</a> — розробник.</li>
</ul>

<hr>

<h2 id="team-rules">Правила командної роботи</h2>

<p>Для спільної роботи над проєктом використовується Git та GitHub.</p>

<h3>Робота з гілками</h3>

<ul>
    <li><b>main</b> — основна стабільна гілка проєкту.</li>
    <li><b>develop</b> — гілка для об'єднання розроблених функцій.</li>
    <li><b>feature/назва-функції</b> — гілки для реалізації нових можливостей.</li>
    <li><b>fix/назва-виправлення</b> — гілки для виправлення помилок.</li>
</ul>

<h3>Правила комітів</h3>

<p>Для комітів використовується зрозумілий формат із зазначенням типу змін:</p>

<ul>
    <li><b>feat:</b> — додавання нової функціональності.</li>
    <li><b>fix:</b> — виправлення помилок.</li>
    <li><b>refactor:</b> — зміна структури коду.</li>
    <li><b>docs:</b> — зміни документації.</li>
    <li><b>style:</b> — форматування коду.</li>
    <li><b>chore:</b> — технічні зміни та налаштування.</li>
</ul>

<p>Приклади комітів:</p>

<pre><code>git commit -m "feat: add drones module"
git commit -m "fix: correct database connection"
git commit -m "docs: update README"</code></pre>

<h3>Стиль коду</h3>

<p>Для форматування та перевірки коду використовується Biome. Усі учасники команди дотримуються єдиних правил оформлення, щоб забезпечити зрозумілість та узгодженість коду.</p>

<hr>

<h2 id="start-project">Запуск проєкту</h2>

<ol>
    <li>
        <p>Склонуйте репозиторій на ваш ПК:</p>
        <pre><code>git clone &lt;REPOSITORY_URL&gt;
cd drones-api</code></pre>
    </li>
    <li>
        <p>Переконайтеся, що встановлено Node.js та npm.</p>
        <pre><code>node -v
npm -v</code></pre>
    </li>
    <li>
        <p>Встановіть усі необхідні залежності:</p>
        <pre><code>npm install</code></pre>
    </li>
    <li>
        <p>Створіть файл <b>.env</b> у кореневій папці проєкту та заповніть необхідні змінні середовища:</p>
        <pre><code>PORT=8000
NODE_ENV=development
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/drones"
CORS_ORIGIN="http://localhost:5173"</code></pre>
        <p>Приклад змінних також знаходиться у файлі <b>.env.example</b>.</p>
    </li>
    <li>
        <p>Перевірте правильність Prisma Schema та підключення до бази даних:</p>
        <pre><code>npx prisma validate</code></pre>
    </li>
    <li>
        <p>Застосуйте міграції бази даних:</p>
        <pre><code>npx prisma migrate dev</code></pre>
    </li>
    <li>
        <p>Згенеруйте Prisma Client:</p>
        <pre><code>npx prisma generate</code></pre>
    </li>
    <li>
        <p>Запустіть проєкт у режимі розробки:</p>
        <pre><code>npm run dev</code></pre>
    </li>
</ol>

<hr>

<h2 id="prisma">Робота з Prisma</h2>

<p>Prisma ORM використовується для опису моделей бази даних, взаємодії з ними та керування міграціями.</p>

<p>Основні команди:</p>

<ul>
    <li><b>Перевірка Prisma Schema:</b>
        <pre><code>npx prisma validate</code></pre>
    </li>
    <li><b>Створення нової міграції:</b>
        <pre><code>npx prisma migrate dev --name init</code></pre>
    </li>
    <li><b>Застосування міграцій у робочому середовищі:</b>
        <pre><code>npx prisma migrate deploy</code></pre>
    </li>
    <li><b>Генерація Prisma Client:</b>
        <pre><code>npx prisma generate</code></pre>
    </li>
    <li><b>Відкриття графічного інтерфейсу бази даних:</b>
        <pre><code>npx prisma studio</code></pre>
    </li>
</ul>

<p>Усі міграції зберігаються в папці <b>prisma/migrations</b>. Після зміни структури моделей необхідно створити та застосувати відповідну міграцію.</p>

<hr>

<h2 id="conclusions">Висновки</h2>

<p>У результаті підготовки Backend-проєкту DRONES було визначено архітектуру серверної частини майбутнього інтернет-магазину та підготовлено основу для подальшої реалізації API.</p>

<p>Було передбачено використання таких технологій та інструментів:</p>

<ul>
    <li>Node.js та Express для створення серверного застосунку.</li>
    <li>TypeScript для статичної типізації.</li>
    <li>Prisma ORM для роботи з базою даних та міграціями.</li>
    <li>Biome для форматування та перевірки коду.</li>
    <li>Git та GitHub для командної роботи.</li>
    <li>Middleware для авторизації та обробки помилок.</li>
    <li>Змінні середовища для налаштування конфігурації та збереження конфіденційних даних.</li>
</ul>

<p>Також було визначено основні моделі бази даних: User, Category, Drone та Adress, їх призначення та зв'язки між собою.</p>

<p>Підготовлена структура дозволить надалі реалізувати функціональність авторизації користувачів, управління каталогом товарів, роботи з адресами, кошиком та оформленням замовлень.</p>