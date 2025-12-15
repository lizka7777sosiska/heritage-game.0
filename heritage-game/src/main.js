// src/main.js
import { BootScene } from './scenes/BootScene.js';
import { MenuScene } from './scenes/MenuScene.js';
import { MapScene } from './scenes/MapScene.js';
import { GameScene } from './scenes/GameScene.js';

console.log('Запускаем Heritage Guardian...');

// Создаем глобальный GameManager ПРОСТОЙ ВЕРСИИ (без импортов)
window.gameManager = {
    playerName: '',
    currentLevel: 1,
    maxLevel: 15,
    scores: {},
    trophies: [],
    settings: { music: true, sound: true },
    gameTime: 0,
    totalScore: 0,
    
    // Простые методы без сложной логики
    getCurrentLevelConfig() {
        // Временная конфигурация прямо здесь
        const LEVELS = {
            1: { city: "Афины", monument: "Парфенон", minigame: "DetectiveGame" },
            2: { city: "Рим", monument: "Колизей", minigame: "DocumentKeeper" },
            // ... добавьте остальные уровни по аналогии
            15: { city: "Париж", monument: "Собор Парижской Богоматери", minigame: "RestorerGame" }
        };
        return LEVELS[this.currentLevel] || LEVELS[1];
    },
    
    completeLevel(score) {
        this.scores[this.currentLevel] = score;
        this.totalScore += score;
        
        if (score >= 70 && this.currentLevel < this.maxLevel) {
            this.currentLevel++;
        }
        
        this.saveProgress();
    },
    
    saveProgress() {
        const data = {
            playerName: this.playerName,
            currentLevel: this.currentLevel,
            scores: this.scores,
            trophies: this.trophies,
            totalScore: this.totalScore,
            settings: this.settings,
            gameTime: this.gameTime
        };
        localStorage.setItem('heritageGame', JSON.stringify(data));
    },
    
    loadFromStorage() {
        const saved = localStorage.getItem('heritageGame');
        if (saved) {
            const data = JSON.parse(saved);
            Object.assign(this, data);
        }
    }
};

// Загружаем сохранение
window.gameManager.loadFromStorage();

// Конфигурация Phaser
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    backgroundColor: '#2c3e50',
    scene: [BootScene, MenuScene, MapScene, GameScene],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

// Запускаем игру
new Phaser.Game(config);