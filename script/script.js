// Основные функции сайта PureMind
document.addEventListener('DOMContentLoaded', function() {
    
    // Инициализация модальных окон
    initModals();
    
    // Инициализация обработчиков событий
    initEventHandlers();
    
    // Инициализация формы подписки
    initSubscriptionForm();
    
    // Инициализация интерактивных элементов
    initInteractiveElements();
    
    // Загрузка закладок из localStorage
    loadBookmarks();
});

// Модальные окна
function initModals() {
    const modals = {
        search: document.getElementById('searchModal'),
        profile: document.getElementById('profileModal'),
        bookmarks: document.getElementById('bookmarksModal')
    };
    
    // Закрытие модальных окон
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            Object.values(modals).forEach(modal => {
                if (modal) modal.style.display = 'none';
            });
        });
    });
    
    // Закрытие при клике вне окна
    window.addEventListener('click', function(event) {
        Object.values(modals).forEach(modal => {
            if (modal && event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // Закрытие по ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            Object.values(modals).forEach(modal => {
                if (modal) modal.style.display = 'none';
            });
        }
    });
    
    return modals;
}

// Обработчики событий
function initEventHandlers() {
    const modals = initModals();
    
    // Обработка всех кнопок и ссылок
    const primaryButtons = document.querySelectorAll('.btn-primary');
    primaryButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.getAttribute('href')) {
                return;
            }
            e.preventDefault();
            const buttonText = this.textContent.trim();
            showNotification(`Выполняется: ${buttonText}...`);
        });
    });

    // Кнопка поиска
    const searchBtn = document.querySelector('a[href="search.html"], .imgmenu a:first-child');
    if (searchBtn) {
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (modals.search) {
                modals.search.style.display = 'block';
                document.getElementById('searchInput').focus();
            }
        });
    }
    
    // Кнопка профиля
    const profileBtn = document.querySelector('a[href="profile.html"], .imgmenu a:nth-child(2)');
    if (profileBtn) {
        profileBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (modals.profile) {
                modals.profile.style.display = 'block';
            }
        });
    }
    
    // Кнопка закладок
    const bookmarksBtn = document.querySelector('a[href="saved.html"], .imgmenu a:nth-child(3)');
    if (bookmarksBtn) {
        bookmarksBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (modals.bookmarks) {
                modals.bookmarks.style.display = 'block';
                updateBookmarksDisplay();
            }
        });
    }

    // Обработка карточек практик
    const practiceCards = document.querySelectorAll('.cam, .practice-item');
    practiceCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (this.getAttribute('href')) {
                return;
            }
            e.preventDefault();
            const practiceName = this.querySelector('span, h3')?.textContent || 'Практика';
            showNotification(`Открываем: ${practiceName} 📖`);
        });
    });

    // Обработка социальных ссылок
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const socialNetworks = {
                'telegram.svg': 'Telegram',
                'vk.svg': 'VKontakte', 
                'youtube.svg': 'YouTube',
                'facebook.svg': 'Facebook',
                'instagram.svg': 'Instagram'
            };
            
            const imgSrc = this.querySelector('img')?.src;
            const socialName = Object.entries(socialNetworks).find(([key]) => 
                imgSrc?.includes(key))?.[1] || 'социальную сеть';
            
            showNotification(`Открываем ${socialName} в новой вкладке 🔗`);
            
            const href = this.getAttribute('href');
            if (href && href !== '#') {
                window.open(href, '_blank');
            }
        });
    });

    // Обработка навигационного меню
    const navLinks = document.querySelectorAll('.menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') && this.getAttribute('href') !== '#') {
                return;
            }
            e.preventDefault();
            const pageName = this.textContent;
            showNotification(`Переходим на: ${pageName} 🧭`);
        });
    });
}

// Функции для поиска
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (!query) {
        showNotification('Введите поисковый запрос', 'error');
        return;
    }
    
    const resultsContainer = document.getElementById('searchResults');
    resultsContainer.innerHTML = '<div class="search-loading">🔍 Ищем...</div>';
    
    // Имитация поиска
    setTimeout(() => {
        const searchResults = simulateSearch(query);
        displaySearchResults(searchResults);
    }, 1000);
}

function simulateSearch(query) {
    const allContent = [
        { title: 'Метод 5S', url: 'method-5s.html', description: 'Японская система организации рабочего пространства', category: 'Методы' },
        { title: 'Утренний ритуал', url: 'practice-morning.html', description: '15 минут для настройки продуктивного дня', category: 'Практики' },
        { title: 'Цифровой детокс', url: 'practice-digital.html', description: 'Очистка цифрового пространства', category: 'Практики' },
        { title: 'Вечерний ритуал', url: 'practice-evening.html', description: 'Завершение дня и подготовка к следующему', category: 'Практики' },
        { title: 'Нейронаука чистоты', url: 'post-neuroscience-cleanliness.html', description: 'Как порядок влияет на мозг', category: 'Блог' },
        { title: 'Японские традиции', url: 'post-japanese-cleaning.html', description: 'Чему мы можем научиться у японцев', category: 'Блог' }
    ];
    
    const lowerQuery = query.toLowerCase();
    return allContent.filter(item => 
        item.title.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery) ||
        item.category.toLowerCase().includes(lowerQuery)
    );
}

function displaySearchResults(results) {
    const resultsContainer = document.getElementById('searchResults');
    
    if (results.length === 0) {
        resultsContainer.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">🔍</div>
                <h3>Ничего не найдено</h3>
                <p>Попробуйте изменить запрос или посмотрите популярные темы</p>
            </div>
        `;
        return;
    }
    
    resultsContainer.innerHTML = `
        <div class="results-header">
            <h3>Найдено результатов: ${results.length}</h3>
        </div>
        <div class="results-list">
            ${results.map(result => `
                <div class="search-result-item">
                    <div class="result-category">${result.category}</div>
                    <h4><a href="${result.url}">${result.title}</a></h4>
                    <p>${result.description}</p>
                    <div class="result-actions">
                        <a href="${result.url}" class="btn-secondary">Перейти</a>
                        <button onclick="addToBookmarks('${result.title}', '${result.url}')" class="btn-bookmark">📑</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Функции для профиля
function showLoginForm() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
}

function showRegisterForm() {
    document.getElementById('registerForm').style.display = 'block';
    document.getElementById('loginForm').style.display = 'none';
}

function handleLogin(event) {
    event.preventDefault();
    showNotification('Вход выполнен успешно! 🎉', 'success');
    setTimeout(() => {
        document.getElementById('profileModal').style.display = 'none';
    }, 1500);
}

function handleRegister(event) {
    event.preventDefault();
    showNotification('Регистрация завершена! Добро пожаловать! 🎉', 'success');
    setTimeout(() => {
        document.getElementById('profileModal').style.display = 'none';
    }, 1500);
}

// Функции для закладок
function loadBookmarks() {
    const bookmarks = JSON.parse(localStorage.getItem('puremind_bookmarks') || '[]');
    return bookmarks;
}

function saveBookmarks(bookmarks) {
    localStorage.setItem('puremind_bookmarks', JSON.stringify(bookmarks));
}

function addToBookmarks(title, url) {
    const bookmarks = loadBookmarks();
    
    // Проверяем, нет ли уже такой закладки
    if (bookmarks.some(bookmark => bookmark.url === url)) {
        showNotification('Эта страница уже в закладках 📑', 'info');
        return;
    }
    
    bookmarks.push({
        title: title,
        url: url,
        date: new Date().toLocaleDateString('ru-RU')
    });
    
    saveBookmarks(bookmarks);
    showNotification('Добавлено в закладки! 📚', 'success');
}

function removeBookmark(url) {
    let bookmarks = loadBookmarks();
    bookmarks = bookmarks.filter(bookmark => bookmark.url !== url);
    saveBookmarks(bookmarks);
    updateBookmarksDisplay();
    showNotification('Закладка удалена', 'info');
}

function updateBookmarksDisplay() {
    const bookmarks = loadBookmarks();
    const emptyState = document.querySelector('.empty-state');
    const bookmarksItems = document.getElementById('bookmarksItems');
    
    if (bookmarks.length === 0) {
        emptyState.style.display = 'block';
        bookmarksItems.style.display = 'none';
    } else {
        emptyState.style.display = 'none';
        bookmarksItems.style.display = 'block';
        
        bookmarksItems.innerHTML = bookmarks.map(bookmark => `
            <div class="bookmark-item">
                <div class="bookmark-content">
                    <h4><a href="${bookmark.url}">${bookmark.title}</a></h4>
                    <span class="bookmark-date">Добавлено: ${bookmark.date}</span>
                </div>
                <button class="btn-remove" onclick="removeBookmark('${bookmark.url}')">🗑️</button>
            </div>
        `).join('');
    }
}

function exploreContent() {
    document.getElementById('bookmarksModal').style.display = 'none';
    showNotification('Открываем интересные материалы... 📖');
    setTimeout(() => {
        window.location.href = 'practices.html';
    }, 1000);
}

// Форма подписки
function initSubscriptionForm() {
    const form = document.querySelector('.subscription-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nameInput = form.querySelector('input[type="text"]');
            const emailInput = form.querySelector('input[type="email"]');
            const frequencyInput = form.querySelector('input[name="frequency"]:checked');
            const agreementInput = form.querySelector('input[type="checkbox"]');
            
            const formData = {
                name: nameInput ? nameInput.value : '',
                email: emailInput ? emailInput.value : '',
                frequency: frequencyInput ? frequencyInput.value : '',
                agreement: agreementInput ? agreementInput.checked : false
            };
            
            if (!formData.name || !formData.email) {
                showNotification('Пожалуйста, заполните имя и email', 'error');
                return;
            }
            
            if (!formData.agreement) {
                showNotification('Необходимо согласие на обработку данных', 'error');
                return;
            }
            
            showNotification('Отправляем данные... 📧');
            
            setTimeout(() => {
                showNotification('Спасибо! Гайд "7 ритуалов для начала" отправлен на вашу почту! 🎉', 'success');
                
                if (nameInput) nameInput.value = '';
                if (emailInput) emailInput.value = '';
                if (agreementInput) agreementInput.checked = false;
                
            }, 2000);
        });
    }
}

// Интерактивные элементы
function initInteractiveElements() {
    // Выбор уровня сложности
    const levelDots = document.querySelectorAll('.c1, .c2, .c3');
    levelDots.forEach(dot => {
        dot.addEventListener('click', function() {
            levelDots.forEach(d => d.classList.remove('active'));
            this.classList.add('active');
            
            const levels = {
                'c1': 'Начальный уровень',
                'c2': 'Средний уровень', 
                'c3': 'Продвинутый уровень'
            };
            
            const levelName = levels[this.classList[0]] || 'Уровень';
            showNotification(`Выбран: ${levelName} 🎯`);
        });
    });
    
    // Преимущества (иконки с текстом)
    const benefits = document.querySelectorAll('.b6tt');
    benefits.forEach(benefit => {
        benefit.addEventListener('click', function() {
            const benefitText = this.querySelector('span').textContent;
            showNotification(`Преимущество: ${benefitText} ✅`);
        });
    });
    
    // Поиск по Enter
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

// Вспомогательные функции
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    const styles = {
        info: { background: '#5D8A7F', color: 'white' },
        error: { background: '#e74c3c', color: 'white' },
        success: { background: '#27ae60', color: 'white' }
    };
    
    const style = styles[type] || styles.info;
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        zIndex: '10000',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        transform: 'translateX(400px)',
        opacity: '0',
        transition: 'all 0.3s ease',
        maxWidth: '350px',
        ...style
    });
    
    const content = notification.querySelector('.notification-content');
    content.style.display = 'flex';
    content.style.justifyContent = 'space-between';
    content.style.alignItems = 'center';
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.background = 'none';
    closeBtn.style.border = 'none';
    closeBtn.style.color = 'inherit';
    closeBtn.style.fontSize = '20px';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.marginLeft = '15px';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
        notification.style.opacity = '1';
    }, 100);
    
    closeBtn.addEventListener('click', function() {
        hideNotification(notification);
    });
    
    const autoHide = setTimeout(() => {
        hideNotification(notification);
    }, 4000);
    
    function hideNotification(notif) {
        clearTimeout(autoHide);
        notif.style.transform = 'translateX(400px)';
        notif.style.opacity = '0';
        setTimeout(() => {
            if (notif.parentNode) {
                notif.parentNode.removeChild(notif);
            }
        }, 300);
    }
}

// Глобальные функции
window.pureMindApp = {
    showNotification,
    initEventHandlers,
    addToBookmarks,
    removeBookmark,
    performSearch
};