// src/scenes/MapScene.js
class MapScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MapScene' });
    }

    create() {
        console.log('MapScene создана!');
        
        // Простой фон
        this.add.rectangle(400, 300, 800, 600, 0x34495e);
        
        // Заголовок
        this.add.text(400, 50, 'КАРТА МИРА - Heritage Guardian', {
            fontSize: '24px',
            fill: '#ecf0f1',
            fontFamily: 'Arial'
        }).setOrigin(0.5);

        this.createLevelPoints();
        this.createBackButton();
        
        // Информация о прогрессе
        const progress = window.gameManager.getCurrentLevelConfig();
        this.add.text(400, 80, `Текущий уровень: ${window.gameManager.currentLevel} - ${progress.city}`, {
            fontSize: '16px',
            fill: '#bdc3c7'
        }).setOrigin(0.5);
    }

    createLevelPoints() {
    // Правильные позиции по порядку слева направо, сверху вниз
    const positions = [
        // РЕГИОН ЕВРОПА (уровни 1-3, 14-15)
        { x: 150, y: 200, level: 1, city: 'Афины', region: 'europe' },
        { x: 250, y: 180, level: 2, city: 'Рим', region: 'europe' },
        { x: 350, y: 200, level: 3, city: 'Стамбул', region: 'europe' },
        
        // РЕГИОН АФРИКА (уровень 4)
        { x: 300, y: 300, level: 4, city: 'Каир', region: 'africa' },
        
        // РЕГИОН АЗИЯ (уровни 5-9)
        { x: 550, y: 200, level: 5, city: 'Пекин', region: 'asia' },
        { x: 650, y: 180, level: 6, city: 'Киото', region: 'asia' },
        { x: 600, y: 250, level: 7, city: 'Агра', region: 'asia' },
        { x: 700, y: 300, level: 8, city: 'Ангкор', region: 'asia' },
        { x: 500, y: 320, level: 9, city: 'Петра', region: 'asia' },
        
        // РЕГИОН АМЕРИКА (уровни 10-13)
        { x: 200, y: 400, level: 10, city: 'Мачу-Пикчу', region: 'america' },
        { x: 150, y: 350, level: 11, city: 'Мехико', region: 'america' },
        { x: 250, y: 380, level: 12, city: 'Нью-Йорк', region: 'america' },
        { x: 350, y: 400, level: 13, city: 'Рио', region: 'america' },
        
        // ВОЗВРАТ В ЕВРОПУ (уровни 14-15)
        { x: 150, y: 150, level: 14, city: 'Лондон', region: 'europe' },
        { x: 250, y: 120, level: 15, city: 'Париж', region: 'europe' }
    ];

    // Создаем регионы сначала
    this.createRegions();
    
    // Затем точки уровней
    positions.forEach(pos => {
        this.createLevelPoint(pos.x, pos.y, pos.level, pos.city, pos.region);
    });
}

createRegions() {
    // Области регионов с подписями
    const regions = [
        { x: 250, y: 150, width: 300, height: 100, color: 0x3498db, alpha: 0.2, name: 'ЕВРОПА' },
        { x: 300, y: 280, width: 150, height: 80, color: 0xe74c3c, alpha: 0.2, name: 'АФРИКА' },
        { x: 600, y: 250, width: 250, height: 150, color: 0x2ecc71, alpha: 0.2, name: 'АЗИЯ' },
        { x: 250, y: 380, width: 200, height: 100, color: 0xf39c12, alpha: 0.2, name: 'АМЕРИКА' }
    ];
    
    regions.forEach(region => {
        // Фон региона
        this.add.rectangle(region.x, region.y, region.width, region.height, region.color, region.alpha);
        
        // Название региона
        this.add.text(region.x, region.y - region.height/2 - 10, region.name, {
            fontSize: '16px',
            fill: this.getRegionColor(region.name),
            fontStyle: 'bold'
        }).setOrigin(0.5);
    });
}

getRegionColor(regionName) {
    const colors = {
        'ЕВРОПА': '#3498db',
        'АФРИКА': '#e74c3c', 
        'АЗИЯ': '#2ecc71',
        'АМЕРИКА': '#f39c12'
    };
    return colors[regionName] || '#ffffff';
}

    createLevelPoint(x, y, levelNumber, cityName) {
        const isLocked = levelNumber > window.gameManager.currentLevel;
        const isCurrent = levelNumber === window.gameManager.currentLevel;
        
        // Цвет круга
        let color = 0x7f8c8d; // Серый - заблокирован
        if (isCurrent) color = 0xf39c12; // Оранжевый - текущий
        else if (!isLocked) color = 0x27ae60; // Зеленый - доступен
        
        const circle = this.add.circle(x, y, 25, color);
        const text = this.add.text(x, y, levelNumber.toString(), {
            fontSize: '16px',
            fill: '#ffffff'
        }).setOrigin(0.5);
        
        // Название города
        this.add.text(x, y - 40, cityName, {
            fontSize: '14px',
            fill: '#ecf0f1'
        }).setOrigin(0.5);

        if (!isLocked) {
            circle.setInteractive();
            circle.on('pointerdown', () => {
                console.log(`Запуск уровня ${levelNumber}`);
                this.startLevel(levelNumber);
            });
        }
        
        // Подсветка текущего уровня
        if (isCurrent) {
            this.add.circle(x, y, 30, 0x000000, 0.3);
        }
    }

    startLevel(levelNumber) {
        const levelConfig = window.gameManager.getCurrentLevelConfig();
        
        // Простое окно информации
        const overlay = this.add.rectangle(400, 300, 800, 600, 0x000000, 0.7);
        const window = this.add.rectangle(400, 300, 400, 300, 0xecf0f1);
        
        this.add.text(400, 200, `Уровень ${levelNumber}`, {
            fontSize: '24px',
            fill: '#2c3e50'
        }).setOrigin(0.5);
        
        this.add.text(400, 230, `${levelConfig.city} - ${levelConfig.monument}`, {
            fontSize: '18px',
            fill: '#34495e'
        }).setOrigin(0.5);
        
        this.add.text(400, 260, `Мини-игра: ${levelConfig.minigame}`, {
            fontSize: '16px',
            fill: '#27ae60'
        }).setOrigin(0.5);

        // Кнопка старта
        const button = this.add.rectangle(400, 320, 150, 40, 0x27ae60);
        const buttonText = this.add.text(400, 320, 'НАЧАТЬ', {
            fontSize: '16px',
            fill: '#ffffff'
        }).setOrigin(0.5);
        
        button.setInteractive();
        button.on('pointerdown', () => {
            this.scene.start('GameScene', { 
                level: levelNumber,
                minigame: levelConfig.minigame 
            });
        });
    }

    createBackButton() {
        const button = this.add.rectangle(50, 50, 80, 30, 0x95a5a6);
        const text = this.add.text(50, 50, 'НАЗАД', {
            fontSize: '14px',
            fill: '#ffffff'
        }).setOrigin(0.5);
        
        button.setInteractive();
        button.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }
}