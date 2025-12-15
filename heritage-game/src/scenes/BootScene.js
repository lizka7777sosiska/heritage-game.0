// src/scenes/BootScene.js
class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }
    
    preload() {
        console.log('BootScene: Загрузка ресурсов...');
        // Просто переходим к меню
        this.scene.start('MenuScene');
    }
}