import { Input } from './Input';
import { Player } from './Player';
import { Level } from './Level';
import { Fire } from './Fire';
import { checkCollision } from './Collision';
import { AshParticle } from './AshParticle';
import { SmokeParticle } from './SmokeParticle';

type GameState = 'PLAYING' | 'WON' | 'GAMEOVER';

export class Game {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private lastTime: number = 0;
  private isRunning: boolean = false;
  private input: Input;
  private player!: Player;
  private level!: Level;
  private fires: Fire[] = [];
  private ashParticles: AshParticle[] = [];
  private smokeParticles: SmokeParticle[] = [];
  private cameraX: number = 0;
  private state: GameState = 'PLAYING';

  private handleResize = () => this.resize();

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Could not get 2D context');
    this.ctx = context;
    this.input = new Input();

    this.init();

    window.addEventListener('resize', this.handleResize);
  }

  private init() {
    this.player = new Player(100, 100);
    this.level = new Level();
    this.fires = [];
    this.ashParticles = [];
    this.smokeParticles = [];
    this.cameraX = 0;
    this.state = 'PLAYING';
    this.lastTime = performance.now();

    // Initialize fires (Properly positioned on platforms)
    this.fires.push(new Fire(500, 440, 60, 60));   // On floor (y=500)
    this.fires.push(new Fire(500, 340, 60, 60));   // On platform 1 (y=400)
    this.fires.push(new Fire(800, 220, 80, 80));   // On platform 2 (y=300)
    this.fires.push(new Fire(1150, 100, 100, 100)); // On platform 3 (y=200)
    this.fires.push(new Fire(1500, 230, 120, 120)); // On platform 4 (y=350)

    // Initialize atmosphere
    for (let i = 0; i < 50; i++) {
      this.ashParticles.push(new AshParticle(this.canvas.width, this.canvas.height));
    }

    this.resize();
  }

  public reset() {
    this.init();
  }

  private resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  public start() {
    this.isRunning = true;
    this.lastTime = performance.now();
    requestAnimationFrame(this.loop.bind(this));
  }

  public stop() {
    this.isRunning = false;
    window.removeEventListener('resize', this.handleResize);
    this.input.cleanup();
  }


  private loop(timeStamp: number) {
    if (!this.isRunning) return;

    const deltaTime = timeStamp - this.lastTime;
    this.lastTime = timeStamp;

    if (this.state === 'PLAYING') {
      this.update(deltaTime);
    }
    this.draw();

    requestAnimationFrame(this.loop.bind(this));
  }

  private update(deltaTime: number) {
    const isDead = this.player.update(deltaTime, this.input, this.level, this.cameraX);
    if (isDead) {
      this.state = 'GAMEOVER';
    }
    
    // Update fires and handle spread/smoke
    const newFires: Fire[] = [];
    // Limit total fires to prevent performance "falling apart"
    const MAX_FIRES = 20;
    
    this.fires.forEach(f => {
      const result = f.update(deltaTime);
      if (result.spawnFire && this.fires.length + newFires.length < MAX_FIRES) {
        newFires.push(result.spawnFire);
      }
      if (result.spawnSmoke) {
        this.smokeParticles.push(new SmokeParticle(f.x + f.width / 2, f.y));
      }
    });
    this.fires.push(...newFires);
    
    // Update smoke
    this.smokeParticles.forEach(p => p.update(deltaTime));
    this.smokeParticles = this.smokeParticles.filter(p => p.life > 0);
    
    // Water vs Fire collision
    this.player.waterParticles.forEach(p => {
      const pRect = { x: p.x, y: p.y, width: p.radius * 2, height: p.radius * 2 };
      this.fires.forEach(f => {
        if (checkCollision(pRect, f)) {
          f.takeDamage(10); // More damage per particle
          p.life = 0;
        }
      });
    });

    // Player vs Fire collision (Damage)
    this.fires.forEach(f => {
      if (checkCollision(this.player, f)) {
        this.state = 'GAMEOVER';
      }
    });

    // Remove extinguished fires
    this.fires = this.fires.filter(f => f.health > 0);
    
    // Victory Condition
    if (this.fires.length === 0 && this.state === 'PLAYING') {
      this.state = 'WON';
    }

    // Update ash
    this.ashParticles.forEach(p => p.update(this.canvas.width, this.canvas.height, this.cameraX, deltaTime));
    
    // Camera follow (smoothed with deltaTime)
    const targetX = this.player.x - this.canvas.width / 2 + this.player.width / 2;
    const lerpFactor = 1 - Math.exp(-deltaTime * 0.005); // Smooth lerp
    this.cameraX += (targetX - this.cameraX) * lerpFactor;
    this.cameraX = Math.max(0, this.cameraX);
  }

  private draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Sky Gradient
    const skyGrad = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
    skyGrad.addColorStop(0, '#0a0a0a');
    skyGrad.addColorStop(1, '#2c0000');
    this.ctx.fillStyle = skyGrad;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Parallax Background
    this.drawParallax();

    // Ash
    this.ashParticles.forEach(p => p.draw(this.ctx, this.cameraX));

    // Smoke
    this.smokeParticles.forEach(p => p.draw(this.ctx, this.cameraX));

    // Level
    this.level.draw(this.ctx, this.cameraX);

    // Fires
    this.fires.forEach(f => f.draw(this.ctx, this.cameraX));

    // Player
    this.player.draw(this.ctx, this.cameraX);

    // Heat Vignette
    const vignette = this.ctx.createRadialGradient(
      this.canvas.width / 2, this.canvas.height / 2, this.canvas.width / 4,
      this.canvas.width / 2, this.canvas.height / 2, this.canvas.width
    );
    vignette.addColorStop(0, 'rgba(255, 69, 0, 0)');
    vignette.addColorStop(1, 'rgba(255, 69, 0, 0.1)');
    this.ctx.fillStyle = vignette;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // HUD
    this.drawHUD();

    if (this.state !== 'PLAYING') {
      this.drawEndScreen();
    }
  }

  private drawParallax() {
    // Distant Mountains (Layer 1)
    this.ctx.fillStyle = '#1a0000';
    const layer1Offset = this.cameraX * 0.2;
    for (let i = 0; i < 5; i++) {
      this.ctx.beginPath();
      this.ctx.moveTo(i * 600 - layer1Offset, this.canvas.height);
      this.ctx.lineTo(i * 600 + 300 - layer1Offset, this.canvas.height - 300);
      this.ctx.lineTo(i * 600 + 600 - layer1Offset, this.canvas.height);
      this.ctx.fill();
    }

    // Distant Trees (Layer 2)
    this.ctx.fillStyle = '#0a0a0a';
    const layer2Offset = this.cameraX * 0.5;
    for (let i = 0; i < 20; i++) {
      const x = i * 150 - (layer2Offset % 150);
      this.ctx.beginPath();
      this.ctx.moveTo(x, this.canvas.height - 50);
      this.ctx.lineTo(x + 25, this.canvas.height - 150);
      this.ctx.lineTo(x + 50, this.canvas.height - 50);
      this.ctx.fill();
    }
  }

  private drawHUD() {
    this.ctx.fillStyle = '#ff4500';
    this.ctx.font = 'bold 24px Arial';
    this.ctx.textAlign = 'left';
    this.ctx.fillText('FIRE RANGER: ASHLINE', 20, 40);

    // Water Tank
    this.ctx.fillStyle = '#333';
    this.ctx.fillRect(20, 60, 200, 20);
    this.ctx.fillStyle = '#00aaff';
    this.ctx.fillRect(20, 60, this.player.waterLevel * 2, 20);
    this.ctx.strokeStyle = '#fff';
    this.ctx.strokeRect(20, 60, 200, 20);
    this.ctx.fillStyle = '#fff';
    this.ctx.font = 'bold 12px Arial';
    this.ctx.fillText('WATER TANK', 25, 75);

    // Fire Count
    this.ctx.fillStyle = '#ff4500';
    this.ctx.fillText(`FIRES REMAINING: ${this.fires.length}`, 20, 110);
  }

  private drawEndScreen() {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.textAlign = 'center';
    this.ctx.fillStyle = this.state === 'WON' ? '#00ff00' : '#ff0000';
    this.ctx.font = 'bold 64px Arial';
    this.ctx.fillText(this.state === 'WON' ? 'MISSION SUCCESS!' : 'RANGER DOWN...', this.canvas.width / 2, this.canvas.height / 2);
    
    this.ctx.fillStyle = '#fff';
    this.ctx.font = '24px Arial';
    this.ctx.fillText(this.state === 'WON' ? 'You saved the forest!' : 'The inferno was too strong.', this.canvas.width / 2, this.canvas.height / 2 + 50);
    
    this.ctx.fillStyle = '#ff4500';
    this.ctx.fillRect(this.canvas.width / 2 - 120, this.canvas.height / 2 + 80, 240, 50);
    this.ctx.fillStyle = '#fff';
    this.ctx.font = 'bold 20px Arial';
    this.ctx.fillText('CLICK TO RESTART', this.canvas.width / 2, this.canvas.height / 2 + 115);

    if (this.input.isMouseDown) {
      this.reset();
    }
  }
}
