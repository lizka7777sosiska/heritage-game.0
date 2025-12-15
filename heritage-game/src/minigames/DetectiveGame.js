// DetectiveGame.js - Мини-игра "Следопыт фактов"
class DetectiveGame {
    constructor(scene) {
        this.scene = scene;
        this.facts = [];
        this.selectedFacts = [];
        this.maxSelections = 3;
        this.timeLeft = 25;
        this.timerText = null;
        this.timerEvent = null;
        this.monument = 'parthenon';
    }

    create(gameData) {
        console.log("🕵️ Запускаем мини-игру 'Следопыт фактов'");
        
        if (gameData && gameData.monument) {
            this.monument = gameData.monument;
            console.log("🏛️ Памятник: " + this.monument);
        }
        
        this.createBackground();
        this.loadGameData();
        this.createTimer();
        this.createCheckButton();
    }

    createBackground() {
        this.scene.add.rectangle(400, 300, 800, 600, 0x000000, 0.7);
        
        let gameBackground = this.scene.add.rectangle(400, 300, 700, 500, 0x2C3E50);
        gameBackground.setStrokeStyle(3, 0xFFD700);
        
        let title = this.scene.add.text(400, 80, 'СЛЕДОПЫТ ФАКТОВ', {
            font: 'bold 28px Arial',
            fill: '#FFD700',
            stroke: '#000000',
            strokeThickness: 3
        });
        title.setOrigin(0.5);
        
        let taskText = this.scene.add.text(400, 120, 'Выберите 3 верных факта о Парфеноне', {
            font: '18px Arial',
            fill: '#FFFFFF'
        });
        taskText.setOrigin(0.5);
        
        this.selectionCounter = this.scene.add.text(400, 150, 'Выбрано: 0/3', {
            font: '16px Arial',
            fill: '#3498DB'
        });
        this.selectionCounter.setOrigin(0.5);
    }

    loadGameData() {
        const monumentsData = {
            'parthenon': [
                { text: "Построен в 447-438 годах до н.э.", correct: true },
                { text: "Архитекторы: Иктин и Калликрат", correct: true },
                { text: "Посвящен богине Афине", correct: true },
                { text: "Сделан полностью из гранита", correct: false },
                { text: "Разрушен римлянами в 100 году до н.э.", correct: false },
                { text: "Изначально был ярко-красного цвета", correct: false }
            ],
            'colosseum': [
                { text: "Построен в 80 году н.э.", correct: true },
                { text: "Вмещал до 50 000 зрителей", correct: true },
                { text: "Построен императором Веспасианом", correct: true },
                { text: "Использовался для морских сражений", correct: false },
                { text: "Сделан полностью из мрамора", correct: false },
                { text: "Имел стеклянную крышу", correct: false }
            ],
            'eiffel_tower': [
                { text: "Построена в 1889 году", correct: true },
                { text: "Высота 324 метра", correct: true },
                { text: "Архитектор: Гюстав Эйфель", correct: true },
                { text: "Изначально была красного цвета", correct: false },
                { text: "Построена за 1 год", correct: false },
                { text: "Сделана полностью из стали", correct: false }
            ],
            'kyoto_temple': [
                { text: "Основан в 794 году", correct: true },
                { text: "Столица Японии более 1000 лет", correct: true },
                { text: "Известен золотым павильоном", correct: true },
                { text: "Разрушен полностью в войне", correct: false },
                { text: "Перенесен в Токио в 1868", correct: false },
                { text: "Имеет всего 10 буддийских храмов", correct: false }
            ]
        };
        
        this.facts = monumentsData[this.monument] || monumentsData['parthenon'];
        
        this.shuffleFacts();
        
        const monumentNames = {
            'parthenon': 'Парфеноне',
            'colosseum': 'Колизее', 
            'eiffel_tower': 'Эйфелевой башне',
            'kyoto_temple': 'Киото'
        };
        
        const name = monumentNames[this.monument] || 'Парфеноне';
        this.scene.children.list.find(function(child) {
            return child.text === 'Выберите 3 верных факта о Парфеноне';
        }).setText('Выберите 3 верных факта о ' + name);
        
        this.createFactCards();
    }

    shuffleFacts() {
        console.log("🔀 Перемешиваем факты...");
        
        for (let i = this.facts.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const temp = this.facts[i];
            this.facts[i] = this.facts[j];
            this.facts[j] = temp;
        }
    }

    createFactCards() {
        this.selectedFacts = [];
        
        for (let i = 0; i < this.facts.length; i++) {
            this.createFactCard(i);
        }
    }

    createFactCard(index) {
        const fact = this.facts[index];
        const column = index % 2;
        const row = Math.floor(index / 2);
        const x = 250 + column * 300;
        const y = 200 + row * 80;
        
        let cardContainer = this.scene.add.container(x, y);
        
        let cardBackground = this.scene.add.graphics();
        cardBackground.fillStyle(0xECF0F1, 1);
        cardBackground.fillRect(-140, -30, 280, 60);
        
        let factText = this.scene.add.text(0, 0, fact.text, {
            font: '14px Arial',
            fill: '#2C3E50',
            wordWrap: { width: 260 },
            align: 'center',
            lineSpacing: 5
        });
        factText.setOrigin(0.5);
        
        cardContainer.add(cardBackground);
        cardContainer.add(factText);
        
        cardBackground.cardContainer = cardContainer;
        cardBackground.factText = factText;
        cardBackground.index = index;
        cardBackground.isSelected = false;
        
        fact.cardBackground = cardBackground;
        fact.factText = factText;
        
        cardBackground.setInteractive(new Phaser.Geom.Rectangle(-140, -30, 280, 60), Phaser.Geom.Rectangle.Contains);
        
        var handleClick = function() {
            this.toggleFactSelection(cardBackground);
        }.bind(this);
        
        cardBackground.on('pointerover', function() {
            if (!cardBackground.isSelected) {
                cardBackground.clear();
                cardBackground.fillStyle(0xD5DBDB, 1);
                cardBackground.fillRect(-140, -30, 280, 60);
            }
        });
        
        cardBackground.on('pointerout', function() {
            if (!cardBackground.isSelected) {
                cardBackground.clear();
                cardBackground.fillStyle(0xECF0F1, 1);
                cardBackground.fillRect(-140, -30, 280, 60);
            }
        });
        
        cardBackground.on('pointerdown', handleClick);
        
        factText.setInteractive({ useHandCursor: true });
        factText.on('pointerdown', handleClick);
    }

    toggleFactSelection(cardBackground) {
        const index = cardBackground.index;
        const factText = cardBackground.factText;
        
        if (cardBackground.isSelected) {
            cardBackground.isSelected = false;
            cardBackground.clear();
            cardBackground.fillStyle(0xECF0F1, 1);
            cardBackground.fillRect(-140, -30, 280, 60);
            factText.setFill('#2C3E50');
            
            this.selectedFacts = this.selectedFacts.filter(function(i) {
                return i !== index;
            });
            
        } else {
            if (this.selectedFacts.length < this.maxSelections) {
                cardBackground.isSelected = true;
                cardBackground.clear();
                cardBackground.fillStyle(0x3498DB, 1);
                cardBackground.fillRect(-140, -30, 280, 60);
                factText.setFill('#FFFFFF');
                
                this.selectedFacts.push(index);
            } else {
                this.scene.tweens.add({
                    targets: cardBackground.cardContainer,
                    scaleX: 1.05,
                    scaleY: 1.05,
                    duration: 100,
                    yoyo: true,
                    ease: 'Power2'
                });
            }
        }
        
        this.updateSelectionCounter();
    }

    updateSelectionCounter() {
        this.selectionCounter.setText('Выбрано: ' + this.selectedFacts.length + '/3');
        
        if (this.selectedFacts.length === this.maxSelections) {
            this.selectionCounter.setFill('#E74C3C');
        } else {
            this.selectionCounter.setFill('#3498DB');
        }
    }

    createTimer() {
        this.timerText = this.scene.add.text(650, 100, 'Время: ' + this.timeLeft, {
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
            this.checkAnswers();
        }
    }

    createCheckButton() {
        let checkButton = this.scene.add.rectangle(400, 480, 200, 50, 0x27AE60);
        checkButton.setInteractive({ useHandCursor: true });
        
        let checkText = this.scene.add.text(400, 480, 'ПРОВЕРИТЬ ОТВЕТЫ', {
            font: 'bold 16px Arial',
            fill: '#FFFFFF'
        });
        checkText.setOrigin(0.5);
        
        var handleCheck = function() {
            this.timerEvent.remove();
            this.checkAnswers();
        }.bind(this);
        
        checkButton.on('pointerdown', handleCheck);
        
        checkButton.on('pointerover', function() {
            checkButton.fillColor = 0x229954;
        });
        
        checkButton.on('pointerout', function() {
            checkButton.fillColor = 0x27AE60;
        });
    }

    checkAnswers() {
        console.log("🔍 Проверяем ответы...");
        
        let correctCount = 0;
        
        this.selectedFacts.forEach(function(index) {
            const cardBackground = this.facts[index].cardBackground;
            const factText = this.facts[index].factText;
            
            if (this.facts[index].correct) {
                correctCount++;
                cardBackground.clear();
                cardBackground.fillStyle(0x27AE60, 1);
                cardBackground.fillRect(-140, -30, 280, 60);
                factText.setFill('#FFFFFF');
                console.log("✅ Правильный ответ: " + this.facts[index].text);
            } else {
                cardBackground.clear();
                cardBackground.fillStyle(0xE74C3C, 1);
                cardBackground.fillRect(-140, -30, 280, 60);
                factText.setFill('#FFFFFF');
                console.log("❌ Неправильный ответ: " + this.facts[index].text);
            }
        }.bind(this));
        
        console.log("📊 Итог: " + correctCount + " правильных из " + this.selectedFacts.length + " выбранных");
        
        this.scene.time.delayedCall(2000, function() {
            this.showResult(correctCount);
        }.bind(this));
    }

    showResult(correctCount) {
        const score = correctCount * 100;
        
        // Создаем окно результата
        let resultOverlay = this.scene.add.rectangle(400, 300, 800, 600, 0x000000, 0.8);
        
        let resultWindow = this.scene.add.rectangle(400, 300, 400, 300, 0x2C3E50);
        resultWindow.setStrokeStyle(3, 0xFFD700);
        
        let resultTitle = this.scene.add.text(400, 200, 'РЕЗУЛЬТАТ', {
            font: 'bold 24px Arial',
            fill: '#FFD700'
        });
        resultTitle.setOrigin(0.5);
        
        let resultText = this.scene.add.text(400, 250, 'Правильных ответов: ' + correctCount + '/3\n\nНабрано очков: ' + score, {
            font: '18px Arial',
            fill: '#FFFFFF',
            align: 'center'
        });
        resultText.setOrigin(0.5);
        
        // Образовательный факт
        const facts = {
            'parthenon': '💡 Парфенон был раскрашен в древности! Изначально он не был белым.',
            'colosseum': '💡 Колизей мог заполняться водой для проведения морских сражений!',
            'eiffel_tower': '💡 Эйфелева башня должна была быть разобрана через 20 лет!',
            'kyoto_temple': '💡 В Киото находится 1600 буддийских храмов и 400 синтоистских святилищ!'
        };
        
        let factText = this.scene.add.text(400, 320, facts[this.monument] || facts['parthenon'], {
            font: '14px Arial',
            fill: '#3498DB',
            fontStyle: 'italic',
            align: 'center',
            wordWrap: { width: 350 }
        });
        factText.setOrigin(0.5);
        
        // Кнопка продолжения
        let continueButton = this.scene.add.rectangle(400, 380, 150, 40, 0x3498DB);
        continueButton.setInteractive({ useHandCursor: true });
        
        let continueText = this.scene.add.text(400, 380, 'ПРОДОЛЖИТЬ', {
            font: '16px Arial',
            fill: '#FFFFFF'
        });
        continueText.setOrigin(0.5);
        
        // Анимация появления
        resultWindow.setScale(0);
        this.scene.tweens.add({
            targets: resultWindow,
            scale: 1,
            duration: 500,
            ease: 'Back.out'
        });
        
        // ОБНОВЛЕННЫЙ ОБРАБОТЧИК КНОПКИ - СОХРАНЕНИЕ ПРОГРЕССА
        continueButton.on('pointerdown', function() {
            // Сохраняем результат в менеджер игры
            if (window.gameManager) {
                // Определяем номер уровня по памятнику
                const levelMap = {
                    'parthenon': 1,
                    'colosseum': 2, 
                    'eiffel_tower': 3,
                    'kyoto_temple': 4
                };
                
                const levelNumber = levelMap[this.monument] || 1;
                const artifact = this.monument + '_artifact';
                
                window.gameManager.completeLevel(levelNumber, score, artifact);
                
                console.log('💾 Прогресс сохранен:');
                console.log('- Уровень: ' + levelNumber);
                console.log('- Очки: ' + score);
                console.log('- Артефакт: ' + artifact);
                
                const stats = window.gameManager.getStats();
                console.log('📊 Общая статистика:', stats);
            } else {
                console.log('⚠️ Менеджер игры не найден');
            }
            
            // Возвращаемся на карту
            this.scene.scene.start('MapScene');
        }.bind(this));
        
        // Эффекты при наведении на кнопку
        continueButton.on('pointerover', function() {
            continueButton.fillColor = 0x2980B9;
        });
        
        continueButton.on('pointerout', function() {
            continueButton.fillColor = 0x3498DB;
        });
    }
}