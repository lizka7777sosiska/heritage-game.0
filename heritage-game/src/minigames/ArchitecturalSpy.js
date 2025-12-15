// ArchitecturalSpy.js - Мини-игра "Архитектурный шпион"
class ArchitecturalSpy {
    constructor(scene) {
        this.scene = scene;
        this.monument = 'parthenon';
        this.elementsToFind = [];
        this.foundElements = [];
        this.timeLeft = 40;
        this.timerText = null;
        this.timerEvent = null;
        this.monumentImage = null;
    }

    create(gameData) {
        console.log("🔍 Запускаем мини-игру 'Архитектурный шпион'");
        
        if (gameData && gameData.monument) {
            this.monument = gameData.monument;
            console.log("🏛️ Памятник: " + this.monument);
        }
        
        this.createBackground();
        this.loadGameData();
        this.createTimer();
        this.createMonumentImage();
        this.createElementsList();
    }

    createBackground() {
        // Фон игры
        this.scene.add.rectangle(400, 300, 800, 600, 0x000000, 0.7);
        
        let gameBackground = this.scene.add.rectangle(400, 300, 750, 550, 0x2C3E50);
        gameBackground.setStrokeStyle(3, 0xFFD700);
        
        // Заголовок
        let title = this.scene.add.text(400, 40, 'АРХИТЕКТУРНЫЙ ШПИОН', {
            font: 'bold 28px Arial',
            fill: '#FFD700',
            stroke: '#000000',
            strokeThickness: 3
        });
        title.setOrigin(0.5);
        
        // Описание задания
        let taskText = this.scene.add.text(400, 80, 'Найдите все архитектурные элементы на изображении', {
            font: '18px Arial',
            fill: '#FFFFFF'
        });
        taskText.setOrigin(0.5);
    }

    loadGameData() {
        // Данные для разных памятников
        const monumentsData = {
            'parthenon': {
                elements: [
                    { name: "Колонны", x: 200, y: 180 },
                    { name: "Фронтон", x: 200, y: 100 },
                    { name: "Фриз", x: 200, y: 250 },
                    { name: "Карниз", x: 280, y: 120 }
                ],
                hint: "Парфенон - образец дорического ордера"
            },
            'colosseum': {
                elements: [
                    { name: "Арки", x: 180, y: 200 },
                    { name: "Колонны", x: 250, y: 150 },
                    { name: "Ярусы", x: 200, y: 100 },
                    { name: "Входы", x: 120, y: 250 }
                ],
                hint: "Колизей - крупнейший амфитеатр Древнего Рима"
            },
            'eiffel_tower': {
                elements: [
                    { name: "Основание", x: 200, y: 280 },
                    { name: "Ажурная решетка", x: 180, y: 180 },
                    { name: "Платформы", x: 200, y: 120 },
                    { name: "Шпиль", x: 200, y: 50 }
                ],
                hint: "Эйфелева башня была самым высоким сооружением мира 41 год"
            },
            'kyoto_temple': {
                elements: [
                    { name: "Пагода", x: 200, y: 100 },
                    { name: "Крыша", x: 200, y: 180 },
                    { name: "Колонны", x: 150, y: 250 },
                    { name: "Ворота", x: 250, y: 250 }
                ],
                hint: "Киото - культурная столица Японии с 1600 храмами"
            }
        };
        
        const data = monumentsData[this.monument] || monumentsData['parthenon'];
        this.elementsToFind = data.elements;
        this.hint = data.hint;
        
        console.log("📋 Элементы для поиска:", this.elementsToFind);
    }

    createTimer() {
        // Таймер
        this.timerText = this.scene.add.text(650, 120, 'Время: ' + this.timeLeft, {
            font: 'bold 20px Arial',
            fill: '#FFFFFF',
            backgroundColor: '#E74C3C',
            padding: { left: 10, right: 10, top: 5, bottom: 5 }
        });
        this.timerText.setOrigin(0.5);
        
        this.timerEvent = this.scene.time.addEvent({
            delay: 1000,
            callback: this.updateTimer,
            callbackScope: this,
            loop: true
        });
    }

    updateTimer() {
        this.timeLeft--;
        this.timerText.setText('Время: ' + this.timeLeft);
        
        if (this.timeLeft <= 10) {
            this.timerText.setFill('#FFD700');
        }
        if (this.timeLeft <= 5) {
            this.timerText.setFill('#E74C3C');
        }
        
        if (this.timeLeft <= 0) {
            this.timerEvent.remove();
            this.checkCompletion();
        }
    }

    createMonumentImage() {
        // Заглушка для изображения памятника
        let imageContainer = this.scene.add.rectangle(200, 300, 300, 400, 0x34495E);
        imageContainer.setStrokeStyle(2, 0xECF0F1);
        
        let imageText = this.scene.add.text(200, 300, 'ИЗОБРАЖЕНИЕ\n' + this.monument.toUpperCase(), {
            font: '16px Arial',
            fill: '#BDC3C7',
            align: 'center'
        });
        imageText.setOrigin(0.5);
        
        // Делаем изображение кликабельным
        imageContainer.setInteractive();
        imageContainer.on('pointerdown', this.handleImageClick.bind(this));
    }

    createElementsList() {
        // Список элементов для поиска
        let listTitle = this.scene.add.text(500, 150, 'Элементы для поиска:', {
            font: 'bold 18px Arial',
            fill: '#FFD700'
        });
        listTitle.setOrigin(0.5);
        
        // Создаем список элементов
        this.elementsToFind.forEach(function(element, index) {
            let yPosition = 200 + index * 50;
            
            // Иконка элемента (не найден)
            let elementIcon = this.scene.add.text(450, yPosition, '🔍', {
                font: '20px Arial'
            });
            
            // Название элемента
            let elementText = this.scene.add.text(480, yPosition, element.name, {
                font: '16px Arial',
                fill: '#E74C3C'
            });
            
            // Сохраняем ссылки для обновления
            element.icon = elementIcon;
            element.text = elementText;
            element.isFound = false;
        }.bind(this));
        
        // Подсказка
        let hintText = this.scene.add.text(500, 400, '💡 ' + this.hint, {
            font: '14px Arial',
            fill: '#3498DB',
            fontStyle: 'italic',
            wordWrap: { width: 250 },
            align: 'center'
        });
        hintText.setOrigin(0.5);
        
        // Счетчик найденных элементов
        this.counterText = this.scene.add.text(500, 450, 'Найдено: 0/' + this.elementsToFind.length, {
            font: '16px Arial',
            fill: '#27AE60'
        });
        this.counterText.setOrigin(0.5);
    }

    handleImageClick(pointer) {
        // Получаем координаты клика относительно изображения
        const imageX = 200;
        const imageY = 300;
        const imageWidth = 300;
        const imageHeight = 400;
        
        // Проверяем, попал ли клик в область изображения
        if (pointer.x < imageX - imageWidth/2 || pointer.x > imageX + imageWidth/2 ||
            pointer.y < imageY - imageHeight/2 || pointer.y > imageY + imageHeight/2) {
            return;
        }
        
        console.log("🖱️ Клик на изображении в координатах:", pointer.x, pointer.y);
        
        // Проверяем, попал ли клик в зону какого-либо элемента
        this.checkElementClick(pointer.x, pointer.y);
    }

    checkElementClick(clickX, clickY) {
        const tolerance = 40; // Допустимое расстояние для клика
        
        this.elementsToFind.forEach(function(element) {
            if (element.isFound) return; // Пропускаем уже найденные
            
            // Вычисляем расстояние от клика до элемента
            const distance = Phaser.Math.Distance.Between(clickX, clickY, element.x, element.y);
            
            if (distance <= tolerance) {
                this.foundElement(element);
            }
        }.bind(this));
    }

    foundElement(element) {
        console.log("✅ Найден элемент:", element.name);
        
        element.isFound = true;
        this.foundElements.push(element);
        
        // Обновляем отображение
        element.icon.setText('✅');
        element.text.setFill('#27AE60');
        
        // Эффект при нахождении
        let foundEffect = this.scene.add.circle(element.x, element.y, 30, 0x27AE60, 0.3);
        this.scene.tweens.add({
            targets: foundEffect,
            alpha: 0,
            scale: 2,
            duration: 1000,
            onComplete: function() {
                foundEffect.destroy();
            }
        });
        
        // Обновляем счетчик
        this.updateCounter();
        
        // Проверяем завершение
        if (this.foundElements.length === this.elementsToFind.length) {
            this.timerEvent.remove();
            this.scene.time.delayedCall(1000, this.showSuccess.bind(this));
        }
    }

    updateCounter() {
        this.counterText.setText('Найдено: ' + this.foundElements.length + '/' + this.elementsToFind.length);
    }

    checkCompletion() {
        if (this.foundElements.length === this.elementsToFind.length) {
            this.showSuccess();
        } else {
            this.showResult();
        }
    }

    showSuccess() {
        const score = this.calculateScore();
        
        let successOverlay = this.scene.add.rectangle(400, 300, 800, 600, 0x000000, 0.8);
        
        let successWindow = this.scene.add.rectangle(400, 300, 400, 300, 0x2C3E50);
        successWindow.setStrokeStyle(3, 0x27AE60);
        
        let successTitle = this.scene.add.text(400, 200, 'УСПЕХ!', {
            font: 'bold 24px Arial',
            fill: '#27AE60'
        });
        successTitle.setOrigin(0.5);
        
        let successText = this.scene.add.text(400, 250, 'Все элементы найдены!\n\nНабрано очков: ' + score, {
            font: '18px Arial',
            fill: '#FFFFFF',
            align: 'center'
        });
        successText.setOrigin(0.5);
        
        this.createContinueButton(successWindow, score);
        
        successWindow.setScale(0);
        this.scene.tweens.add({
            targets: successWindow,
            scale: 1,
            duration: 500,
            ease: 'Back.out'
        });
    }

    showResult() {
        const score = this.calculateScore();
        
        let resultOverlay = this.scene.add.rectangle(400, 300, 800, 600, 0x000000, 0.8);
        
        let resultWindow = this.scene.add.rectangle(400, 300, 400, 300, 0x2C3E50);
        resultWindow.setStrokeStyle(3, 0xE74C3C);
        
        let resultTitle = this.scene.add.text(400, 200, 'ВРЕМЯ ВЫШЛО!', {
            font: 'bold 24px Arial',
            fill: '#E74C3C'
        });
        resultTitle.setOrigin(0.5);
        
        let resultText = this.scene.add.text(400, 250, 'Найдено элементов: ' + this.foundElements.length + '/' + this.elementsToFind.length + '\n\nНабрано очков: ' + score, {
            font: '18px Arial',
            fill: '#FFFFFF',
            align: 'center'
        });
        resultText.setOrigin(0.5);
        
        this.createContinueButton(resultWindow, score);
        
        resultWindow.setScale(0);
        this.scene.tweens.add({
            targets: resultWindow,
            scale: 1,
            duration: 500,
            ease: 'Back.out'
        });
    }

    calculateScore() {
        const baseScore = 100;
        const timeBonus = Math.max(0, this.timeLeft) * 2;
        const completionBonus = (this.foundElements.length / this.elementsToFind.length) * 100;
        
        return baseScore + timeBonus + completionBonus;
    }

    createContinueButton(parentWindow, score) {
        let continueButton = this.scene.add.rectangle(400, 350, 150, 40, 0x3498DB);
        continueButton.setInteractive({ useHandCursor: true });
        
        let continueText = this.scene.add.text(400, 350, 'ПРОДОЛЖИТЬ', {
            font: '16px Arial',
            fill: '#FFFFFF'
        });
        continueText.setOrigin(0.5);
        
        continueButton.on('pointerdown', function() {
            // Сохраняем результат
            if (window.gameManager) {
                const levelMap = {
                    'parthenon': 1,
                    'colosseum': 2, 
                    'eiffel_tower': 3,
                    'kyoto_temple': 4
                };
                
                const levelNumber = levelMap[this.monument] || 1;
                const artifact = this.monument + '_spy_artifact';
                
                window.gameManager.completeLevel(levelNumber, Math.floor(score), artifact);
                console.log('💾 Прогресс сохранен (Архитектурный шпион)');
            }
            
            this.scene.scene.start('MapScene');
        }.bind(this));
        
        continueButton.on('pointerover', function() {
            continueButton.fillColor = 0x2980B9;
        });
        
        continueButton.on('pointerout', function() {
            continueButton.fillColor = 0x3498DB;
        });
    }
}