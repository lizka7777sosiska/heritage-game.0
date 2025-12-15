// src/data/levels.js
export const LEVELS_CONFIG = {
    1: {
        city: "Афины",
        country: "Греция",
        monument: "Парфенон",
        minigame: "DetectiveGame",
        region: "europe",
        requiredScore: 70,
        background: "athens_bg",
        era: "Древняя Греция (V век до н.э.)"
    },
    2: {
        city: "Рим",
        country: "Италия", 
        monument: "Колизей",
        minigame: "DocumentKeeper",
        region: "europe",
        requiredScore: 75,
        background: "rome_bg",
        era: "Римская империя (I век)"
    },
    3: {
        city: "Стамбул",
        country: "Турция",
        monument: "Айя-София",
        minigame: "ChronologyDetective",
        region: "europe",
        requiredScore: 80,
        background: "istanbul_bg",
        era: "Византийская империя (VI век)"
    },
    4: {
        city: "Каир",
        country: "Египет",
        monument: "Пирамиды Гизы",
        minigame: "ArchaeologicalDig",
        region: "africa",
        requiredScore: 75,
        background: "cairo_bg",
        era: "Древний Египет (XXVI век до н.э.)"
    },
    5: {
        city: "Пекин",
        country: "Китай",
        monument: "Великая Китайская стена",
        minigame: "RestorerGame",
        region: "asia",
        requiredScore: 80,
        background: "beijing_bg",
        era: "Империя Мин (XIV век)"
    },
    6: {
        city: "Киото",
        country: "Япония",
        monument: "Золотой павильон",
        minigame: "DetectiveGame",
        region: "asia",
        requiredScore: 85,
        background: "kyoto_bg",
        era: "Период Муромати (XIV век)"
    },
    7: {
        city: "Агра",
        country: "Индия",
        monument: "Тадж-Махал",
        minigame: "DocumentKeeper",
        region: "asia",
        requiredScore: 85,
        background: "agra_bg",
        era: "Империя Великих Моголов (XVII век)"
    },
    8: {
        city: "Ангкор",
        country: "Камбоджа",
        monument: "Ангкор-Ват",
        minigame: "ChronologyDetective",
        region: "asia",
        requiredScore: 80,
        background: "angkor_bg",
        era: "Кхмерская империя (XII век)"
    },
    9: {
        city: "Петра",
        country: "Иордания",
        monument: "Сокровищница",
        minigame: "ArchaeologicalDig",
        region: "asia",
        requiredScore: 75,
        background: "petra_bg",
        era: "Набатейское царство (I век)"
    },
    10: {
        city: "Мачу-Пикчу",
        country: "Перу",
        monument: "Город инков",
        minigame: "RestorerGame",
        region: "america",
        requiredScore: 80,
        background: "machu_bg",
        era: "Империя инков (XV век)"
    },
    11: {
        city: "Мехико",
        country: "Мексика",
        monument: "Теотиуакан",
        minigame: "DetectiveGame",
        region: "america",
        requiredScore: 85,
        background: "mexico_bg",
        era: "Цивилизация майя (II век)"
    },
    12: {
        city: "Нью-Йорк",
        country: "США",
        monument: "Статуя Свободы",
        minigame: "DocumentKeeper",
        region: "america",
        requiredScore: 75,
        background: "newyork_bg",
        era: "Современность (XIX век)"
    },
    13: {
        city: "Рио-де-Жанейро",
        country: "Бразилия",
        monument: "Статуя Христа-Искупителя",
        minigame: "ChronologyDetective",
        region: "america",
        requiredScore: 80,
        background: "rio_bg",
        era: "Современность (XX век)"
    },
    14: {
        city: "Лондон",
        country: "Великобритания",
        monument: "Стоунхендж",
        minigame: "ArchaeologicalDig",
        region: "europe",
        requiredScore: 85,
        background: "london_bg",
        era: "Неолит (III тысячелетие до н.э.)"
    },
    15: {
        city: "Париж",
        country: "Франция",
        monument: "Собор Парижской Богоматери",
        minigame: "RestorerGame",
        region: "europe",
        requiredScore: 90,
        background: "paris_bg",
        era: "Средневековье (XII век)",
        unlockTrophy: "final_master"
    }
};

export const MINIGAME_TYPES = {
    DetectiveGame: 'Следопыт фактов',
    DocumentKeeper: 'Документ хранителя', 
    ChronologyDetective: 'Хронологический сыщик',
    ArchaeologicalDig: 'Археологические раскопки',
    RestorerGame: 'Реставратор'
};

export const REGIONS = {
    europe: { name: 'Европа', color: 0x3498db, startLevel: 1, endLevel: 3 },
    africa: { name: 'Африка', color: 0xe74c3c, startLevel: 4, endLevel: 4 },
    asia: { name: 'Азия', color: 0x2ecc71, startLevel: 5, endLevel: 9 },
    america: { name: 'Америка', color: 0xf39c12, startLevel: 10, endLevel: 15 }
};