// src/scenes/MenuScene.js
class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }
    
    create() {
        console.log('MenuScene создана!');
        
        // Фон
        this.add.rectangle(400, 300, 800, 600, 0x2c3e50);
        
        // Заголовок
        this.add.text(400, 150, 'HERITAGE GUARDIAN', {
            fontSize: '32px',
            fill: '#ecf0f1'
        }).setOrigin(0.5);
        
        // Если нет имени - ввод имени
        if (!window.gameManager.playerName) {
            this.createNameInput();
        } else {
            this.createMainMenu();
        }
    }
    
   createNameInput() {
    // Убираем предыдущие элементы ввода если есть
    const oldInput = document.getElementById('name-input');
    if (oldInput) oldInput.remove();
    
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Введите ваше имя';
    input.id = 'name-input';
    input.style.cssText = `
        position: absolute; 
        left: 50%; 
        top: 50%; 
        transform: translate(-50%, -50%);
        width: 300px; 
        padding: 15px; 
        font-size: 18px;
        z-index: 1000;
        border: 2px solid #34495e;
        border-radius: 5px;
        text-align: center;
    `;
    document.body.appendChild(input);
    input.focus(); // Автофокус
    
    // Кнопка сохранения - центрируем под полем ввода
    const button = this.add.rectangle(400, 350, 200, 50, 0x27ae60);
    const text = this.add.text(400, 350, 'СОХРАНИТЬ И НАЧАТЬ', {
        fontSize: '18px',
        fill: '#ffffff'
    }).setOrigin(0.5);
    
    button.setInteractive();
    button.on('pointerdown', () => {
        if (input.value.trim()) {
            window.gameManager.playerName = input.value.trim();
            window.gameManager.saveProgress();
            input.remove();
            this.createMainMenu();
        } else {
            alert('Пожалуйста, введите ваше имя!');
        }
    });
    
    // Также сохранять по нажатию Enter
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            if (input.value.trim()) {
                window.gameManager.playerName = input.value.trim();
                window.gameManager.saveProgress();
                input.remove();
                this.createMainMenu();
            }
        }
    });
}
    
    createMainMenu() {
        this.add.text(400, 200, `Добро пожаловать, ${window.gameManager.playerName}!`, {
            fontSize: '20px',
            fill: '#bdc3c7'
        }).setOrigin(0.5);
        
        // Кнопки меню
        const buttons = [
            { y: 280, text: 'ИГРАТЬ', scene: 'MapScene' },
            { y: 340, text: 'НАСТРОЙКИ', action: () => console.log('Настройки') },
            { y: 400, text: 'РЕЙТИНГ', action: () => console.log('Рейтинг') }
        ];
        
        buttons.forEach(btn => {
            const button = this.add.rectangle(400, btn.y, 250, 50, 0x34495e);
            const text = this.add.text(400, btn.y, btn.text, {
                fontSize: '20px',
                fill: '#ecf0f1'
            }).setOrigin(0.5);
            
            button.setInteractive();
            button.on('pointerdown', () => {
                if (btn.scene) this.scene.start(btn.scene);
                else if (btn.action) btn.action();
            });
        });
    }
}