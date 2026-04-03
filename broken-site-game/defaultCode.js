window.INITIAL_BROKEN_HTML = `<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0"> 
    <title>Зелёный Росток — Магазин семян</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">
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
            box-sizing: border-box; margin: 0; padding: 0; 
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
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            position: sticky;
            top: 0;
            z-index: -10; 
            animation: header-jitter 3s infinite;
        }

        @keyframes header-jitter {
            0%, 90%, 100% { transform: none; }
            91% { transform: translate(-2px, 1px) rotate(0.1deg); }
            93% { transform: translate(2px, -1px) rotate(-0.1deg); }
            95% { transform: translate(-1px, 2px); }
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
            background: rgba(255,0,0,0.05);
        }

        .product-card {
            background: var(--card-bg);
            border-radius: 15px;
            padding: 25px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.03);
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
            box-shadow: 0 5px 20px rgba(0,0,0,0.2);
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
            box-shadow: 0 5px 20px rgba(0,0,0,0.2);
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

    <script>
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

        console.log("Магазин семян инициализирован. Уровень поломки: МАКСИМАЛЬНЫЙ.");
    </script>

</body>
</html>`;
