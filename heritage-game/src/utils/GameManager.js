// src/utils/GameManager.js
import { LEVELS_CONFIG } from '../data/levels.js';

class GameManager {
    constructor() {
        this.playerName = '';
        this.currentLevel = 1;
        this.maxLevel = 15;
        this.scores = {};
        this.trophies = [];
        this.settings = { music: true, sound: true };
        this.gameTime = 0;
        this.totalScore = 0;
        this.loadFromStorage();
    }

    getCurrentLevelConfig() {
        return LEVELS_CONFIG[this.currentLevel];
    }

    completeLevel(score) {
        const levelConfig = this.getCurrentLevelConfig();
        this.scores[this.currentLevel] = score;
        this.totalScore += score;
        
        // Проверяем трофей за идеальное прохождение
        if (score >= 95) {
            this.unlockTrophy(`perfect_${this.currentLevel}`);
        }
        
        // Открываем следующий уровень при успешном прохождении
        if (score >= levelConfig.requiredScore && this.currentLevel < this.maxLevel) {
            this.currentLevel++;
        }
        
        this.saveProgress();
        return this.currentLevel;
    }

    unlockTrophy(trophyId) {
        if (!this.trophies.includes(trophyId)) {
            this.trophies.push(trophyId);
            return true;
        }
        return false;
    }

    getProgress() {
        const completed = Object.keys(this.scores).length;
        return {
            completed: completed,
            total: this.maxLevel,
            percentage: Math.round((completed / this.maxLevel) * 100)
        };
    }

    getRegionProgress() {
        const regions = {};
        Object.values(LEVELS_CONFIG).forEach(level => {
            if (!regions[level.region]) {
                regions[level.region] = { completed: 0, total: 0 };
            }
            regions[level.region].total++;
            if (this.scores[level]) {
                regions[level.region].completed++;
            }
        });
        return regions;
    }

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
    }

    loadFromStorage() {
        const saved = localStorage.getItem('heritageGame');
        if (saved) {
            const data = JSON.parse(saved);
            this.playerName = data.playerName || '';
            this.currentLevel = data.currentLevel || 1;
            this.scores = data.scores || {};
            this.trophies = data.trophies || [];
            this.totalScore = data.totalScore || 0;
            this.settings = data.settings || { music: true, sound: true };
            this.gameTime = data.gameTime || 0;
        }
    }

    resetGame() {
        this.currentLevel = 1;
        this.scores = {};
        this.trophies = [];
        this.totalScore = 0;
        this.gameTime = 0;
        this.saveProgress();
    }
}

window.gameManager = new GameManager();