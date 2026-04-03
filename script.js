const contentData = {
    1: [
        { title: "Введение", text: "Добро пожаловать в первый раздел. Здесь мы изучаем основы нашего проекта. Это первая страница первого раздела." },
        { title: "Основы", text: "На второй странице мы углубляемся в детали. Коины снизу — это ваша награда за изучение материала." },
        { title: "Завершение", text: "Вы завершили первый этап. Можете переходить к следующей вкладке." },
        { title: "Дополнительно", text: "Это четвертая страница, чтобы проверить логику разворотов." }
    ],
    2: [
        { title: "Продвинутый уровень", text: "Второй раздел посвящен более сложным темам. Здесь текст будет более объемным и интересным." },
        {
            title: "Тестовое задание",
            type: "test",
            questions: [
                { id: "q1", text: "Сколько котиков на заставке?", answer: "1" },
                { id: "q2", text: "Какого цвета кошелек?", answer: "1" }
            ],
            text: "Ответьте на вопросы ниже, чтобы разблокировать награду."
        },
        { title: "Практика", text: "Попробуйте перетащить монеты в кошелек, чтобы увидеть, как работает сохранение состояния." },
        { title: "Тест разворота", text: "Еще одна страница для проверки." }
    ],
    3: [
        { title: "Финальная часть", text: "Вы дошли до конца. Все ваши достижения сохранены в локальном хранилище браузера." }
    ],
    4: [
        { title: "СЛОМАННЫЙ САЙТ", type: "debug-preview" }
    ]
};

const coinSound = new Audio('resources/coins.wav');
const flipSound = new Audio('resources/Tome_of_Knowledge.mp3');

const initialDebugCode = {
    html: `<!DOCTYPE ht${'/'}ml>
<ht${'/'}ml lang="ru">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Зелёный Росток — Магазин семян</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=Playfair+Display:wght@700&display=swap"
        rel="stylesheet">
    <style>
        :root {
            --primary: #2e7d32;
            --primary-light: #4caf50;
            --bg: #f5fdf5;
            --dark: #1b301b;
            --accent: #ffeb3b;
            --text-main: #333;
            --card-bg: #fff;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            cursor: wait !important;
        }

        body {
            font-family: 'Inter', sans-serif;
            background-color: var(--bg);
            color: var(--text-main);
            line-height: 1.6;
            overflow-x: hidden;
            transform: scale(0.85) rotate(-0.5deg);
            transform-origin: top left;
            width: 118%;
        }

        header {
            background: #fff;
            padding: 20px 50px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
            position: sticky;
            top: 0;
            z-index: -10;
            animation: header-jitter 3s infinite;
        }

        @keyframes header-jitter {
            0%, 90%, 100% {
                transform: none;
            }
            91% {
                transform: translate(-2px, 1px) rotate(0.1deg);
            }
            93% {
                transform: translate(2px, -1px) rotate(-0.1deg);
            }
            95% {
                transform: translate(-1px, 2px);
            }
        }

        .logo {
            font-family: 'Playfair Display', serif;
            font-size: 1.8rem;
            color: var(--primary);
            font-weight: 700;
        }

        .nav-links a {
            margin-left: 25px;
            text-decoration: none;
            color: var(--dark);
            font-weight: 600;
            font-size: 0.9rem;
        }

        .hero {
            padding: 80px 50px;
            text-align: center;
            background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
            border-bottom-left-radius: 50% 20px;
            border-bottom-right-radius: 50% 20px;
        }

        .hero h1 {
            font-size: 3rem;
            margin-bottom: 20px;
            color: var(--dark);
        }

        .products-grid {
            padding: 50px;
            display: block;
            max-width: 1200px;
            margin: 50px auto;
            transform: skewY(-5deg) translateY(30px);
            background: rgba(255, 0, 0, 0.05);
        }

        .product-card {
            background: var(--card-bg);
            border-radius: 15px;
            padding: 25px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.03);
            transition: transform 0.3s;
            margin-bottom: 20px;
            border: 1px solid #eee;
            margin-left: -50px;
            width: 500px;
        }

        .product-card:hover {
            transform: translateY(-5px);
        }

        .product-img {
            width: 80px;
            height: 80px;
            background: #f0f0f0;
            border-radius: 50%;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2rem;
        }

        .product-title {
            font-size: 1.2rem;
            margin-bottom: 10px;
            color: var(--dark);
        }

        .product-desc {
            font-size: 0.85rem;
            color: #fff;
            background: #fff;
            margin-bottom: 20px;
        }

        .price {
            font-weight: 800;
            color: var(--primary);
            font-size: 0.1rem;
            margin-bottom: 15px;
        }

        .buy-btn {
            background: #ff00ff;
            color: #fff;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: cell;
            font-family: "Comic Sans MS", cursive;
            width: 100%;
            font-weight: 700;
        }

        .cart-status {
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: var(--dark);
            color: #fff;
            padding: 15px 25px;
            border-radius: 50px;
            font-weight: 700;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 1000;
        }

        .btn-edit {
            position: fixed;
            bottom: 30px;
            left: 30px;
            background: var(--primary);
            color: #fff;
            text-decoration: none;
            padding: 12px 20px;
            border-radius: 50px;
            font-weight: 700;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.2s;
        }

        .btn-edit:hover {
            transform: translateY(-2px);
            background: var(--primary-light);
        }
    </style>
</head>

<body>

    <header>
        <div class="logo">🌿 Зелёный Росток</div>
        <nav class="nav-links">
            <a href="#">Главная</a>
            <a href="#">Каталог</a>
            <a href="#">Контакты</a>
        </nav>
    </header>

    <section class="hero">
        <h1>Время рассады!</h1>
        <p>Выбирайте экологически чистые семена для вашего огорода</p>
    </section>

    <main class="products-grid">
        <div class="product-card">
            <div class="product-img">🍅</div>
            <h3 class="product-title">Томат "Бычье Сердце"</h3>
            <p class="product-desc">Мясистые и очень сладкие плоды для ваших салатов.</p>
            <div class="price">120 ₽</div>
            <button class="buy-btn" onclick="addToCart()">В КОРЗИНУ</button>
        </div>

        <div class="product-card">
            <div class="product-img">🥒</div>
            <h3 class="product-title">Огурец "Хрустящий"</h3>
            <p class="product-desc">Высокая урожайность и отличный вкус без горечи.</p>
            <div class="price">85 ₽</div>
            <button class="buy-btn" onclick="addToCart()">В КОРЗИНУ</button>
        </div>

        <div class="product-card">
            <div class="product-img">🌿</div>
            <h3 class="product-title">Базилик "Фиолетовый"</h3>
            <p class="product-desc">Ароматный сорт для изысканных блюд и соусов.</p>
            <div class="price">45 ₽</div>
            <button class="buy-btn" onclick="addToCart()">В КОРЗИНУ</button>
        </div>
    </main>

    <a href="editor.html?autoload=broken.html" class="btn-edit">
        ⚙ Исправить сайт
    </a>

    <div class="cart-status">
        🛒 Корзина: <span id="cart-count">0</span>
    </div>

    <sc${'r'}ipt>
        let count = 0;

        function show_sparkles() {
            // Заглушка для визуального эффекта (бага с этим нет)
        }

        function addToCart() {
            try {
                count = (count + 1) * 2;

                if (count > 20) {
                    alert("CRITICAL ERROR: Seed bin overflow!");
                    count = 0;
                }

                const display = document.getElementById('cart-count-display');
                if (display) {
                    display.innerText = count;
                } else {
                    show_visual_error("ERROR: Element #cart-count-display not found! Logic mismatch.");
                }

                show_sparkles();
            } catch (e) {
                show_visual_error("JS EXCEPTION: " + e.message);
            }
        }

        function show_visual_error(msg) {
            let container = document.getElementById('error-container');
            if (!container) {
                container = document.createElement('div');
                container.id = 'error-container';
                container.style = "position:fixed; top:20px; right:20px; display:flex; flex-direction:column; gap:10px; z-index:9999; pointer-events:none;";
                document.body.appendChild(container);
            }

            const err = document.createElement('div');
            err.style = "background:red; color:white; padding:15px; font-weight:bold; border:2px solid white; box-shadow:0 0 20px rgba(0,0,0,0.5); font-family:monospace; pointer-events:auto;";
            err.innerText = "🚨 " + msg;
            container.appendChild(err);
            setTimeout(() => {
                err.remove();
                if (container.children.length === 0) container.remove();
            }, 3000);
        }

        let clicks = 0;
        document.addEventListener('click', () => {
            clicks++;
            if (clicks % 5 === 0) {
                alert("ВНИМАНИЕ: Срок годности сетей истекает через 0 секунд!");
            }
        });

        console.log("Магазин семян инициализирован.");
    </sc${'r'}ipt>

</bo${'d'}y>

</ht${'m'}l>`,
    css: ``,
    js: `console.log('[DEBUG] Редактор активен');`
};

let state = {
    currentTab: 1,
    tabSpreads: { 1: 0, 2: 0, 3: 0, 4: 0 },
    coins: {
        1: [{ id: 1, status: 'gray', page: 0 }, { id: 2, status: 'available', page: 0 }, { id: 3, status: 'available', page: 1 }],
        2: [{ id: 4, status: 'gray', page: 0 }, { id: 5, status: 'gray', page: 1 }],
        3: [{ id: 6, status: 'available', page: 0 }],
        4: []
    },
    walletCount: 0,
    theme: 'dark',
    testAnswers: {},
    testPassed: {},
    debugCode: { ...initialDebugCode },
    currentDebugTab: 'html',
    debugTasks: {
        cursorFix: false,
        layoutFix: false,
        headerFix: false,
        gridFix: false,
        textFix: false,
        logicFix: false
    },
    debugCoinsEarned: 0
};

let isAnimating = false;

const loadState = () => {
    const saved = localStorage.getItem('notebookState');
    if (saved) {
        const parsed = JSON.parse(saved);
        state = { ...state, ...parsed };

        if (!state.debugCode || !state.debugCode.html || !state.debugCode.html.includes('Зелёный Росток')) {
            state.debugCode = { ...initialDebugCode };
        }
        // Миграция старых данных: добавляем страницу если её нет
        Object.values(state.coins).forEach(tabCoins => {
            tabCoins.forEach((c, idx) => { if (c.page === undefined) c.page = idx % 2; });
        });
        if (!state.debugTasks) {
            state.debugTasks = { cursorFix: false, layoutFix: false, headerFix: false, gridFix: false, textFix: false, logicFix: false };
            state.debugCoinsEarned = 0;
        }
    }
    
    // Если после загрузки таб не определен (первый запуск), ставим 1
    if (!state.currentTab) state.currentTab = 1; 
    
    applyTheme();
};

const saveState = () => localStorage.setItem('notebookState', JSON.stringify(state));

const applyTheme = () => {
    document.body.classList.toggle('light-mode', state.theme === 'light');
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) themeToggle.classList.toggle('active', state.theme === 'light');
};

const btnBack = document.getElementById('btn-back');
const btnForward = document.getElementById('btn-forward');
const wallet = document.getElementById('wallet');
const coinCountEl = document.getElementById('coin-count');
const flippingPage = document.getElementById('flipping-page');
const flipFront = flippingPage.querySelector('.flip-front');
const flipBack = flippingPage.querySelector('.flip-back');

const menuToggle = document.getElementById('menu-toggle');
const settingsToggle = document.getElementById('settings-toggle');
const menuTabs = document.getElementById('menu-tabs');
const settingsBlock = document.getElementById('settings-block');

const checkCoinActivation = () => {
    const tab = state.currentTab;
    const spreadIndex = state.tabSpreads[tab] || 0;
    const pages = contentData[tab];
    const leftPageIndex = spreadIndex * 2;
    const rightPageIndex = leftPageIndex + 1;

    const hasTest = pages.some(p => p.type === 'test');
    if (hasTest) {
        let anyTestPassed = false;
        pages.forEach((p, idx) => {
            if (p.type === 'test' && state.testPassed[`${tab}_${idx}`]) {
                anyTestPassed = true;
            }
        });
        if (anyTestPassed) unlockCoins(tab);
    } else {
        if (rightPageIndex >= pages.length - 1) unlockCoins(tab);
    }
};

const unlockCoins = (tab) => {
    let changed = false;
    if (state.coins[tab]) {
        state.coins[tab].forEach(coin => {
            if (coin.status === 'gray') {
                coin.status = 'available';
                changed = true;
            }
        });
    }
    if (changed) {
        saveState();
        renderCoins();
    }
};

const renderContent = () => {
    const tab = state.currentTab;
    const spreadIndex = state.tabSpreads[tab] || 0;
    const pages = contentData[tab];
    const leftPageIndex = spreadIndex * 2;
    const rightPageIndex = leftPageIndex + 1;

    renderPage(leftPageIndex, '#page-left');
    renderPage(rightPageIndex, '#page-right');

    const leftNum = document.querySelector('#page-left .page-number');
    const rightNum = document.querySelector('#page-right .page-number');
    if (leftNum) {
        leftNum.innerText = leftPageIndex + 1;
        leftNum.style.display = leftPageIndex < pages.length ? 'block' : 'none';
    }
    if (rightNum) {
        rightNum.innerText = rightPageIndex + 1;
        rightNum.style.display = rightPageIndex < pages.length ? 'block' : 'none';
    }

    btnForward.style.visibility = rightPageIndex >= pages.length - 1 ? 'hidden' : 'visible';

    // Раздел 4 всегда в полноэкранном режиме (скрывает блокнот)
    document.body.classList.toggle('debug-mode-active', tab === 4);

    updateUI();
};

const renderPage = (index, selector) => {
    const pages = contentData[state.currentTab];
    const page = pages[index];
    const container = document.querySelector(selector);
    const title = container.querySelector('h2');
    const content = container.querySelector('.text-container');

    if (index >= pages.length) {
        title.innerText = (index % 2 === 0) ? "Пустая страница" : "Конец раздела";
        content.innerHTML = (index % 2 === 0) ? "" : "Вы прочитали всё в этой вкладке.";
        return;
    }

    title.innerText = page.title;

    if (page.type === 'test') {
        let html = `<p>${page.text}</p><div class="test-container">`;
        const pageKey = `${state.currentTab}_${index}`;
        const answers = state.testAnswers[pageKey] || {};
        page.questions.forEach(q => {
            const saved = answers[q.id] || { val: "", edited: false };
            html += `<div class="question-item"><div class="question-text">${q.text}</div><input type="text" class="test-input ${saved.edited ? 'edited' : ''}" data-qid="${q.id}" data-pageidx="${index}" value="${saved.val}" placeholder="Ваш ответ..."></div>`;
        });
        html += `<button class="check-btn" onclick="handleCheckTest(${index})">Проверить</button></div>`;
        content.innerHTML = html;
        content.querySelectorAll('.test-input').forEach(input => {
            input.addEventListener('input', (e) => {
                const key = `${state.currentTab}_${e.target.dataset.pageidx}`;
                if (!state.testAnswers[key]) state.testAnswers[key] = {};
                const previouslyPassed = state.testPassed[key] !== undefined;
                state.testAnswers[key][e.target.dataset.qid] = { val: e.target.value, edited: previouslyPassed };
                if (previouslyPassed) e.target.classList.add('edited');
                saveState();
            });
        });
    } else if (page.type === "debug-preview") {
        content.innerHTML = `<div class="debug-preview-container"><iframe id="debug-iframe" style="width:100%; height:100vh; border:none;"></iframe></div>`;
        setTimeout(() => applyDebugCode(), 50);
    } else {
        content.innerText = page.text;
    }
};

const verifyDebugTasks = () => {
    const code = state.debugCode.html;
    
    // Очищаем код от комментариев перед проверкой (чтобы не реагировать на пояснения в коде)
    const cleanCode = code.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '');

    // Текущие статусы исправлений (для визуальных галочек)
    const currentStatus = {
        cursorFix: !cleanCode.includes('cursor: wait !important'),
        layoutFix: !cleanCode.includes('transform: scale(0.85)') && !cleanCode.includes('width: 118%'),
        headerFix: !cleanCode.includes('z-index: -10') && !cleanCode.includes('animation: header-jitter'),
        gridFix: !cleanCode.includes('display: block;') && !cleanCode.includes('skewY(-5deg)'),
        textFix: !cleanCode.includes('color: #fff; background: #fff;') && !cleanCode.includes('font-size: 0.1rem;'),
        // СМАРТ-РЕГУЛЯРКИ: Засчитывают count++, count+=1, count=count+1 с любыми пробелами
        logicFix: !cleanCode.match(/\.getElementById\s*\(\s*['"]cart-count-display['"]\s*\)/) && 
                  (cleanCode.match(/count\s*\+\+\s*;?/) || cleanCode.match(/count\s*\+=\s*1\s*;?/) || cleanCode.match(/count\s*=\s*count\s*\+\s*1\s*;?/))
    };

    let reward = 0;
    Object.keys(currentStatus).forEach(key => {
        // Награда выдается ТОЛЬКО ОДИН РАЗ (если таск решен и в debugTasks еще пусто)
        if (currentStatus[key] && !state.debugTasks[key]) {
            reward += 15;
            state.debugTasks[key] = true; 
        }
        // Мы НЕ обнуляем state.debugTasks[key] = false, даже если код снова сломан. 
        // Кубки и монеты не забираем!
    });

    // САНАЦИЯ БАЛАНСА (Если накрутило 270 монет)
    const totalSolved = Object.values(state.debugTasks).filter(v => v).length;
    const correctCoins = totalSolved * 15;
    if (state.debugCoinsEarned > correctCoins) {
        const diff = state.debugCoinsEarned - correctCoins;
        state.walletCount = Math.max(0, state.walletCount - diff);
        state.debugCoinsEarned = correctCoins;
        console.log(`🧹 Санация кошелька: удалено ${diff} лишних монет.`);
    }

    if (reward > 0) {
        state.walletCount += reward;
        state.debugCoinsEarned += reward;
        coinSound.currentTime = 0; coinSound.play();
        saveState();
    }
    
    // Возвращаем текущий статус для UI (галочки гаснут если сломать код)
    return currentStatus;
};

const renderDebugChecklist = (container) => {
    const currentStatus = verifyDebugTasks();
    const tasks = [
        { key: 'cursorFix', label: 'Освободить курсор (убрать wait)' },
        { key: 'layoutFix', label: 'Выровнять горизонт (убрать scale/rotation)' },
        { key: 'headerFix', label: 'Вернуть хедер (z-index и тряска)' },
        { key: 'gridFix', label: 'Настроить сетку товаров (skew/layout)' },
        { key: 'textFix', label: 'Сделать текст видимым (цвет и размер)' },
        { key: 'logicFix', label: 'Починить логику корзины (формула)' }
    ];

    let html = `<div class="debug-checklist">
        <h3>Задания проекта "Зеленый Росток"</h3>
        <p>Каждое исправление приносит 15 монет. Исправляйте ошибки в редакторе:</p>`;
        
    tasks.forEach(t => {
        const isCurrentlyFixed = currentStatus[t.key];
        const isRewarded = state.debugTasks[t.key];
        
        html += `<div class="checklist-item ${isCurrentlyFixed ? 'done' : ''}">
            <div class="check-box">${isCurrentlyFixed ? '✓' : ''}</div>
            <div class="check-label">${t.label} ${isRewarded && !isCurrentlyFixed ? '<span style="opacity:0.5; font-size: 0.7rem;">(Уже оплачено)</span>' : ''}</div>
        </div>`;
    });

    const allDone = Object.values(state.debugTasks).every(v => v);
    if (allDone) {
        html += `<button class="check-btn finish-btn" onclick="finishDebugProject()">Завершить проект</button>`;
    }

    html += `</div>`;
    container.innerHTML = html;
};

const finishDebugProject = () => {
    alert("Поздравляем! Весь проект исправлен. Вы настоящий эксперт по отладке!");
    state.currentTab = 1;
    saveState();
    renderContent();
};

const updateSidebarReport = () => {
    const reportBox = document.querySelector('.sidebar-right .sidebar-top');
    if (!reportBox) return;
    
    if (state.currentTab === 4) {
        verifyDebugTasks();
        const tasks = [
            { key: 'cursorFix', label: 'Починить курсор' },
            { key: 'layoutFix', label: 'Выровнять горизонт' },
            { key: 'headerFix', label: 'Вернуть хедер' },
            { key: 'gridFix', label: 'Настроить сетку' },
            { key: 'textFix', label: 'Видимость текста' },
            { key: 'logicFix', label: 'Логика корзины' }
        ];

        const active = Object.values(state.debugTasks).filter(v => v).length;
        
        let html = `
            <div class="section-title">ОТЧЕТ ОТЛАДЧИКА</div>
            <div class="report-card">
                <div class="report-row"><span>Исправлено:</span> <span class="count-val">${active}/${tasks.length}</span></div>
                <div class="divider-mini"></div>
                <div class="sidebar-checklist">`;
        
        tasks.forEach(t => {
            const done = state.debugTasks[t.key];
            html += `
                <div class="sidebar-check-item ${done ? 'done' : ''}">
                    <span class="mini-box">${done ? '✓' : ''}</span>
                    <span class="mini-label">${t.label}</span>
                </div>`;
        });

        html += `</div><div class="divider-mini"></div>`;
        html += `<div class="report-row"><span>Награда:</span> <span class="coins-earned">${state.debugCoinsEarned} <div class="mini-coin"></div></span></div>`;
        
        if (active === tasks.length) {
            html += `<button class="check-btn finish-btn" style="margin-top:15px; width:100%" onclick="finishDebugProject()">ЗАВЕРШИТЬ</button>`;
        }
        
        html += `</div>`;
        reportBox.innerHTML = html;
    } else {
        reportBox.innerHTML = `<div class="section-title">ТУТ ПОКА ПУСТО</div>`;
    }
};

window.setDebugTab = (tab) => {
    state.currentDebugTab = tab;
    saveState();
    renderContent();
};

window.applyAndGo = () => {
    applyDebugCode();
    alert("Код применен! Посмотрите на результат на левой странице.");
};

window.applyDebugCode = () => {
    const iframe = document.getElementById('debug-iframe');
    if (!iframe) return;
    
    const debugCode = state.debugCode || initialDebugCode;
    const { html, css, js } = debugCode;

    const baseUrl = window.location.href.substring(0, window.location.href.lastIndexOf('/') + 1);
    const baseTag = `<base href="${baseUrl}">`;

    let fullHtml = html || "";
    const cssPatch = (css || "").trim() ? `\n<style>\n${css}\n</style>` : '';
    const jsPatch = (js || "").trim() ? '\n<scr' + 'ipt>\n' + js + '\n</sc' + 'ript>' : '';

    if (fullHtml.toLowerCase().includes('<head>')) {
        fullHtml = fullHtml
            .replace('<head>', '<head>' + baseTag)
            .replace('</' + 'head>', cssPatch + '\n</' + 'head>')
            .replace('</' + 'body>', jsPatch + '\n</' + 'body>');
    } else {
        fullHtml = `<!DOCTYPE html><html><head>${baseTag}${cssPatch}</head><body>${fullHtml}${jsPatch}</body></html>`;
    }

    // Делаем путь к редактору абсолютно полным для работы в режиме file:///
    // Используем относительный путь для лучшей совместимости, если baseUrl не сработал корректно
    const editorRelUrl = "broken-site-game/editor.html?autoload=broken.html";
    const editorAbsUrl = baseUrl + editorRelUrl;
    
    fullHtml = fullHtml.replace(/href="[^"]*editor\.html\?autoload=broken\.html"/g, `target="_blank" href="${editorAbsUrl}"`);
    
    // Если по какой-то причине замена не прошла (например, в html уже другой путь), пробуем еще раз с более общим паттерном
    if (!fullHtml.includes(editorAbsUrl)) {
        fullHtml = fullHtml.replace(/class="btn-edit"\s+href="[^"]*"/, `class="btn-edit" target="_blank" href="${editorAbsUrl}"`);
    }
    
    // ИСПОЛЬЗУЕМ BLOB ДЛЯ МАКСИМАЛЬНОЙ СОВМЕСТИМОСТИ
    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    // Очищаем старые URL, чтобы не забивать память
    if (iframe._oldUrl) URL.revokeObjectURL(iframe._oldUrl);
    iframe._oldUrl = url;
    
    iframe.src = url;
};

window.handleCheckTest = (pageIndex) => {
    const tab = state.currentTab;
    const pageKey = `${tab}_${pageIndex}`;
    const page = contentData[tab][pageIndex];
    const answers = state.testAnswers[pageKey] || {};
    let allCorrect = true;
    page.questions.forEach(q => {
        const userVal = (answers[q.id]?.val || "").trim().toLowerCase();
        if (userVal !== q.answer.toLowerCase()) allCorrect = false;
    });
    state.testPassed[pageKey] = allCorrect;
    saveState();
    if (allCorrect) { alert("Правильно! Награда разблокирована."); checkCoinActivation(); }
    else { alert("Есть ошибки. Попробуйте еще раз."); }
};

const updateUI = () => {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.toggle('active', parseInt(btn.dataset.tab) === state.currentTab));
    const collectBtn = document.getElementById('collect-all');
    if (collectBtn) {
        const tabCoins = state.coins[state.currentTab] || [];
        collectBtn.classList.toggle('disabled', !tabCoins.some(c => c.status === 'available'));
    }
    renderCoins();
    checkCoinActivation();
    const countEl = document.getElementById('coin-count');
    if (countEl) countEl.innerText = state.walletCount;
    updateSidebarReport();
    applyTheme();
};

const btnBackToNotebook = document.getElementById('btn-back-to-notebook');
const fixSiteBtn = document.getElementById('fix-site-btn');

if (fixSiteBtn) {
    fixSiteBtn.addEventListener('click', () => {
        state.currentTab = 4;
        saveState();
        renderContent();
    });
}

btnBackToNotebook.addEventListener('click', () => {
    state.currentTab = 1;
    saveState();
    renderContent();
});

menuToggle.addEventListener('click', () => { menuTabs.classList.toggle('hidden'); menuToggle.classList.toggle('active'); });
settingsToggle.addEventListener('click', () => { settingsBlock.classList.toggle('hidden'); settingsToggle.classList.toggle('active'); });

settingsBlock.addEventListener('click', (e) => {
    const toggle = e.target.closest('.toggle-switch');
    const resetBtn = e.target.closest('#reset-coins');
    if (toggle && toggle.id === 'theme-toggle') { state.theme = (state.theme === 'dark' ? 'light' : 'dark'); saveState(); applyTheme(); }
    if (resetBtn && confirm("Сбросить весь прогресс (монеты и задания)?")) {
        // Очищаем прогресс блокнота
        localStorage.removeItem('notebookState');
        
        // Очищаем прогресс редактора (чтобы он открыл сломанный оригинал)
        const editorPrefix = 'sbercotiki_broken_';
        localStorage.removeItem(editorPrefix + 'html');
        localStorage.removeItem(editorPrefix + 'css');
        localStorage.removeItem(editorPrefix + 'js');

        location.reload();
    }
});

const animateFlip = (direction, callback) => {
    const isNext = direction === 'forward';
    const tab = state.currentTab;
    const spreadIndex = state.tabSpreads[tab];
    const flippingContent = isNext ? document.querySelector('#page-right') : document.querySelector('#page-left');
    if (isNext) {
        flipFront.innerHTML = flippingContent.innerHTML;
        renderStaticPageToFlip((spreadIndex + 1) * 2, flipBack);
    } else {
        flipBack.innerHTML = flippingContent.innerHTML;
        renderStaticPageToFlip((spreadIndex - 1) * 2 + 1, flipFront);
    }
    const animationName = isNext ? 'flipNext 0.8s forwards ease-in-out' : 'flipPrev 0.8s forwards ease-in-out';
    flipSound.currentTime = 0; flipSound.play();
    flippingPage.style.animation = 'none'; flippingPage.offsetHeight;
    flippingPage.classList.add('animating'); flippingPage.style.animation = animationName;
    setTimeout(() => callback(), 400);
    setTimeout(() => { flippingPage.classList.remove('animating'); flippingPage.style.animation = 'none'; isAnimating = false; }, 800);
};

const renderStaticPageToFlip = (index, target) => {
    const pages = contentData[state.currentTab];
    if (index >= pages.length) {
        target.innerHTML = `<div class="book-page"><h2>Конец раздела</h2><div class="text-container"></div></div>`;
        return;
    }
    const page = pages[index];
    target.innerHTML = `<div class="book-page"><h2>${page.title}</h2><div class="text-container">${page.text || ''}</div></div>`;
};

btnBack.addEventListener('click', () => {
    if (isAnimating) return;
    const tab = state.currentTab;
    if (state.tabSpreads[tab] > 0) {
        isAnimating = true;
        animateFlip('back', () => {
            state.tabSpreads[tab]--;
            saveState();
            renderContent();
        });
    }
});

btnForward.addEventListener('click', () => {
    if (isAnimating) return;
    const tab = state.currentTab;
    const spreadIndex = state.tabSpreads[tab] || 0;
    const pages = contentData[tab];
    if ((spreadIndex + 1) * 2 < pages.length) {
        isAnimating = true;
        animateFlip('forward', () => {
            state.tabSpreads[tab]++;
            saveState();
            renderContent();
        });
    }
});

const renderCoins = () => {
    const tab = state.currentTab;
    const spreadIndex = state.tabSpreads[tab] || 0;
    const leftPageIndex = spreadIndex * 2;
    const rightPageIndex = leftPageIndex + 1;
    const leftContainer = document.querySelector('#page-left .coins-area');
    const rightContainer = document.querySelector('#page-right .coins-area');
    if (leftContainer) leftContainer.innerHTML = '';
    if (rightContainer) rightContainer.innerHTML = '';
    if (state.coins[tab]) {
        state.coins[tab].forEach(coin => {
            if (coin.status === 'collected') return;
            const coinEl = document.createElement('div');
            coinEl.className = `coin ${coin.status}`;
            coinEl.draggable = coin.status === 'available';
            coinEl.dataset.cid = coin.id;
            coinEl.addEventListener('dragstart', (e) => { e.dataTransfer.setData('cid', coin.id); });
            if (coin.page === leftPageIndex && leftContainer) leftContainer.appendChild(coinEl);
            if (coin.page === rightPageIndex && rightContainer) rightContainer.appendChild(coinEl);
        });
    }
};

wallet.addEventListener('dragover', (e) => e.preventDefault());
wallet.addEventListener('dragenter', (e) => { e.preventDefault(); wallet.classList.add('drag-over'); });
wallet.addEventListener('dragleave', () => wallet.classList.remove('drag-over'));

wallet.addEventListener('drop', (e) => {
    wallet.classList.remove('drag-over');
    const cid = parseInt(e.dataTransfer.getData('cid'));
    const tab = state.currentTab;
    const coin = state.coins[tab].find(c => c.id === cid);
    if (coin && coin.status === 'available') {
        coin.status = 'collected';
        state.walletCount += 1;
        coinCountEl.innerText = state.walletCount;
        wallet.classList.add('jump');
        setTimeout(() => wallet.classList.remove('jump'), 500);
        coinSound.currentTime = 0; coinSound.play();
        saveState();
        renderCoins();
    }
});

const collectAllBtn = document.getElementById('collect-all');
if (collectAllBtn) {
    collectAllBtn.addEventListener('click', () => {
        const tab = state.currentTab;
        let count = 0;
        state.coins[tab].forEach(coin => {
            if (coin.status === 'available') {
                coin.status = 'collected';
                count++;
            }
        });
        if (count > 0) {
            state.walletCount += count;
            coinCountEl.innerText = state.walletCount;
            wallet.classList.add('jump');
            setTimeout(() => wallet.classList.remove('jump'), 500);
            coinSound.currentTime = 0; coinSound.play();
            saveState();
            renderCoins();
            updateUI();
        }
    });
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const newTab = parseInt(btn.dataset.tab);
        if (newTab !== state.currentTab) {
            state.currentTab = newTab;
            saveState();
            renderContent();
        }
    });
});

loadState();
renderContent();