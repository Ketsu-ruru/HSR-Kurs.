// === НАСТРОЙКИ ===
const ADMIN_PASSWORD = 'admin123';
const CHARACTERS_KEY = 'hsr_characters';

// === ИНИЦИАЛИЗАЦИЯ ===
document.addEventListener('DOMContentLoaded', () => {
    // Проверка сессии админа
    if (sessionStorage.getItem('isAdmin') === 'true') {
        showAdminPanel();
    }
    
    const descInput = document.getElementById('charDescription');
    if (descInput) {
        descInput.addEventListener('input', updateDescCount);
    }
});

function checkAdmin() {
    const password = document.getElementById('adminPassword').value;
    const errorEl = document.getElementById('loginError');
    
    if (password === ADMIN_PASSWORD) {
        sessionStorage.setItem('isAdmin', 'true');
        showAdminPanel();
        errorEl.textContent = '';
    } else {
        errorEl.textContent = 'Неверный пароль!';
    }
}

function showAdminPanel() {
    document.getElementById('adminLogin').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
    loadCharacters();
}

function logoutAdmin() {
    sessionStorage.removeItem('isAdmin');
    window.location.href = 'HonkaiStarRail.html';
}

// === РАБОТА С ПЕРСОНАЖАМИ ===

// Загрузка персонажей из localStorage
function getCharacters() {
    const data = localStorage.getItem(CHARACTERS_KEY);
    return data ? JSON.parse(data) : [];
}

// Сохранение персонажей в localStorage
function saveCharacters(characters) {
    localStorage.setItem(CHARACTERS_KEY, JSON.stringify(characters));
}

// Отрисовка списка персонажей в админке
function loadCharacters() {
    const characters = getCharacters();
    const grid = document.getElementById('charactersGrid');
    const countEl = document.getElementById('charCount');
    
    countEl.textContent = characters.length;
    
    if (characters.length === 0) {
        grid.innerHTML = '<p style="color: #FFB273; opacity: 0.7;">Персонажей пока нет. Добавьте первого!</p>';
        return;
    }
    
    grid.innerHTML = characters.map(char => `
        <div class="character-card-admin">
            <img src="${char.image}" alt="${char.name}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22 viewBox=%220 0 80 80%22%3E%3Crect fill=%22%23081130%22 stroke=%22%23FFB273%22 width=%2280%22 height=%2280%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%2212%22 fill=%22%23FFB273%22%3E${char.name.charAt(0)}%3C/text%3E%3C/svg%3E'">
            <div class="info">
                <h4>${char.name}</h4>
                <p>${char.description}</p>
            </div>
            <div class="actions">
                <button class="edit-btn" onclick="editCharacter(${char.id})">✎</button>
                <button class="delete-btn" onclick="deleteCharacter(${char.id})">🗑</button>
            </div>
        </div>
    `).join('');
}

// Сброс формы
function resetForm() {
    document.getElementById('charId').value = '';
    document.getElementById('charName').value = '';
    document.getElementById('charImage').value = '';
    document.getElementById('charDescription').value = '';
    document.getElementById('formTitle').textContent = '➕ Добавить персонажа';
    updateDescCount();
}

// Счётчик символов
function updateDescCount() {
    const textarea = document.getElementById('charDescription');
    const count = document.getElementById('descCount');
    if (textarea && count) {
        count.textContent = `${textarea.value.length}/300`;
    }
}

// Сохранение персонажа (добавление или редактирование)
function saveCharacter() {
    const id = document.getElementById('charId').value;
    const name = document.getElementById('charName').value.trim();
    const image = document.getElementById('charImage').value.trim();
    const description = document.getElementById('charDescription').value.trim();
    
    // Валидация
    if (!name || !image || !description) {
        alert('Заполните все обязательные поля!');
        return;
    }
    
    let characters = getCharacters();
    
    if (id) {
        // Редактирование существующего
        const index = characters.findIndex(c => c.id == id);
        if (index !== -1) {
            characters[index] = { ...characters[index], name, image, description };
        }
    } else {
        // Добавление нового
        const newChar = {
            id: Date.now(), // Уникальный ID на основе времени
            name,
            image,
            description,
            createdAt: new Date().toISOString()
        };
        characters.push(newChar);
    }
    
    saveCharacters(characters);
    loadCharacters();
    resetForm();
    alert(id ? 'Персонаж обновлён! ✨' : 'Персонаж добавлен! ✨');
}

// Редактирование персонажа
function editCharacter(id) {
    const characters = getCharacters();
    const char = characters.find(c => c.id === id);
    
    if (char) {
        document.getElementById('charId').value = char.id;
        document.getElementById('charName').value = char.name;
        document.getElementById('charImage').value = char.image;
        document.getElementById('charDescription').value = char.description;
        document.getElementById('formTitle').textContent = '✎ Редактировать персонажа';
        updateDescCount();
        
        // Прокрутка к форме
        document.querySelector('.character-form').scrollIntoView({ behavior: 'smooth' });
    }
}

// Удаление персонажа
function deleteCharacter(id) {
    if (!confirm('Удалить этого персонажа? Это действие нельзя отменить.')) {
        return;
    }
    
    let characters = getCharacters();
    characters = characters.filter(c => c.id !== id);
    saveCharacters(characters);
    loadCharacters();
    alert('Персонаж удалён! 🗑');
}

// Выход из аккаунта (общая функция)
function logout() {
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('isAdmin');
    window.location.href = 'HonkaiStarRail.html';
}