// Ключ для localStorage
const CHARACTERS_KEY = 'hsr_characters';

// Данные персонажей по умолчанию (если в localStorage пусто)
const defaultCharacters = [
    { id: 1, name: "Керидра", image: "./image/Ceridra.png", description: "Керидра — правительница главного города Амфореуса..." },
    { id: 2, name: "Фаенон", image: "./image/Фаенон.png", description: "Описание Фаенон..." },
    { id: 3, name: "Мидей", image: "./image/Мидей.png", description: "Описание Мидей..." },
    { id: 4, name: "Темень", image: "./image/Темень.png", description: "Темень — второе «я» Март 7..." },
    { id: 5, name: "Анакса", image: "./image/Анакса.png", description: "Описание Анакса..." },
    { id: 6, name: "Гисиленса", image: "./image/Гисиленса.png", description: "Гисиленса — персонаж игры Honkai: Star Rail..." },
    { id: 7, name: "Аглая", image: "./image/Аглая.png", description: "Описание Аглая..." },
    { id: 8, name: "Кирена", image: "./image/Кирена.png", description: "Описание Кирена..." },
    { id: 9, name: "Трибби", image: "./image/Трибби.png", description: "Описание Трибби..." },
    { id: 10, name: "Цифер", image: "./image/Цифер.png", description: "Описание Цифер..." },
    { id: 11, name: "Кастория", image: "./image/Кастория.png", description: "Описание Кастория..." },
    { id: 12, name: "Гиацина", image: "./image/Гиацина.png", description: "Описание Гиацина..." }
];

// Получение персонажей (из localStorage или дефолтные)
function getCharacters() {
    const stored = localStorage.getItem(CHARACTERS_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    // Если пусто - сохраняем дефолтные и возвращаем их
    localStorage.setItem(CHARACTERS_KEY, JSON.stringify(defaultCharacters));
    return defaultCharacters;
}

// Перемешивание массива (алгоритм Фишера-Йейтса)
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Создание HTML карточки персонажа
function createCharacterCard(character) {
    return `
        <div class="character-card" onclick="selectCharacter(${character.id})">
            <img src="${character.image}" alt="${character.name}" class="character-image" 
                 onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22250%22 height=%22250%22 viewBox=%220 0 250 250%22%3E%3Crect fill=%22%23081130%22 stroke=%22%23FFB273%22 width=%22250%22 height=%22250%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%2220%22 fill=%22%23FFB273%22%3E${character.name.charAt(0)}%3C/text%3E%3C/svg%3E'">
            <div class="character-info">
                <div class="character-name">${character.name}</div>
            </div>
        </div>
    `;
}

// Отрисовка персонажей
function renderCharacters(characters) {
    const list = document.getElementById('charactersList');
    if (!list) return;
    list.innerHTML = characters.map(createCharacterCard).join('');
}

// Прокрутка влево/вправо
function scrollCharacters(direction) {
    const wrapper = document.getElementById('charactersWrapper');
    if (!wrapper) return;
    const scrollAmount = 270;
    wrapper.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

// Загрузка и перемешивание персонажей
async function shuffleAndLoad() {
    const list = document.getElementById('charactersList');
    if (!list) return;
    
    list.innerHTML = '<div class="loading">Загрузка персонажей...</div>';
    
    try {
        // Имитация задержки для плавности
        await new Promise(resolve => setTimeout(resolve, 300));
        
        const characters = getCharacters();
        const shuffled = shuffleArray(characters);
        renderCharacters(shuffled);
        
    } catch (error) {
        list.innerHTML = '<div class="loading">Ошибка загрузки 😢</div>';
        console.error('Error:', error);
    }
}

// Выбор персонажа
function selectCharacter(id) {
    const characters = getCharacters();
    const character = characters.find(c => c.id === id);
    if (character) {
        alert(`Выбран персонаж: ${character.name}\n\n${character.description}`);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    shuffleAndLoad();
});