// ===== КОРЗИНА =====

let cart = [];
let total = 0;


document.body.appendChild(cartBox);


// Кнопки фото Камыша
document.querySelectorAll('.drink').forEach(item => {
    const button = document.createElement('button');
    button.textContent = 'Добавить в корзину';
    button.className = 'add-button';

    button.onclick = () => {
        const name = item.querySelector('h3').textContent;
        const price = parseInt(item.querySelector('strong').textContent);

        // "∞" не число — ставим 0
        addToCart(name, isNaN(price) ? 0 : price);
    };

    item.appendChild(button);
});

// Кнопки привычек
document.querySelectorAll('.dessert').forEach(item => {
    const button = document.createElement('button');
    button.textContent = '+';
    button.className = 'add-button';

    button.onclick = () => {
        const name = item.querySelector('h3').textContent;
        const price = parseInt(item.querySelector('strong').textContent);

        addToCart(name, isNaN(price) ? 0 : price);
    };

    item.appendChild(button);
});

// Подписка на новости
document.querySelector('footer form').addEventListener('submit', function(event) {
    event.preventDefault();

    const email = this.querySelector('input').value;

    if (email.trim() !== '') {
        alert('Спасибо за подписку! 🐾');
        this.reset();
    }
});

// ===== ПОДАРКИ В ПВЗ =====

const giftForm = document.getElementById('gift-form');

if (giftForm) {
    giftForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const data = new FormData(this);
        const name = data.get('name');
        const contact = data.get('contact');
        const service = data.get('service');
        const pvz = data.get('pvz');
        const gift = data.get('gift');
        const comment = data.get('comment');

        if (!name || !contact || !service || !pvz || !gift) {
            alert('Пожалуйста, заполните все обязательные поля 🐾');
            return;
        }

        // Здесь можно отправить данные на сервер / в Telegram-бота.
        // Пока просто показываем подтверждение:
        alert(
            `Спасибо, ${name}! 🐾\n` +
            `Подарок: ${gift}\n` +
            `ПВЗ: ${service}, ${pvz}\n` +
            `Мы свяжемся с вами (${contact}), чтобы подтвердить отправку.`
        );

        this.reset();
    });
}

// ===== ПОДПИСКА НА НОВОСТИ =====

const subscribeForm = document.getElementById('subscribe-form');

if (subscribeForm) {
    subscribeForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const email = this.querySelector('input').value;

        if (email.trim() !== '') {
            alert('Спасибо за подписку! 🐾');
            this.reset();
        }
    });
}