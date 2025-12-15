// GameScene.js - Сцена для мини-игр
class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
        this.currentMinigame = null;
    }

    init(data) {
        this.monument = data.monument || 'parthenon';
        this.levelNumber = data.levelNumber || 1;
        this.gameType = data.gameType || 'detective'; // Тип игры: 'detective' или 'spy'
    }

    create() {
        console.log("🎲 Запущена игровая сцена для: " + this.monument + ", тип: " + this.gameType);
        
        if (this.gameType === 'spy') {
            // Запускаем Архитектурного шпиона
            this.currentMinigame = new ArchitecturalSpy(this);
        } else {
            // Запускаем Следопыта фактов (по умолчанию)
            this.currentMinigame = new DetectiveGame(this);
        }
        
        this.currentMinigame.create({
            monument: this.monument,
            levelNumber: this.levelNumber
        });
    }
}