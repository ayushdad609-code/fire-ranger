import { Input } from './Input';
import { Level } from './Level';
import type { Rect } from './Level';
import { checkCollision } from './Collision';
import { WaterParticle } from './WaterParticle';

export class Player {
  public x: number;
  public y: number;
  public width: number = 40;
  public height: number = 60;
  public color: string = '#00aaff';
  
  private vx: number = 0;
  private vy: number = 0;
  private speed: number = 300; // pixels per second
  private jumpForce: number = -600; // pixels per second
  private gravity: number = 1500; // pixels per second squared
  public isGrounded: boolean = false;

  public waterParticles: WaterParticle[] = [];
  public waterLevel: number = 100;
  private shootCooldown: number = 0;
  private animationTimer: number = 0;
  private facing: number = 1; // 1 for right, -1 for left

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  public update(deltaTime: number, input: Input, level: Level, cameraX: number) {
    const dt = deltaTime / 1000; // delta time in seconds
    this.animationTimer += deltaTime * 0.01;

    // Horizontal movement
    if (input.isPressed('KeyA') || input.isPressed('ArrowLeft')) {
      this.vx = -this.speed;
      this.facing = -1;
    } else if (input.isPressed('KeyD') || input.isPressed('ArrowRight')) {
      this.vx = this.speed;
      this.facing = 1;
    } else {
      this.vx = 0;
    }

    // Move horizontally and check collisions
    this.x += this.vx * dt;
    this.handleHorizontalCollisions(level.platforms);

    // Jump
    if ((input.isPressed('Space') || input.isPressed('KeyW') || input.isPressed('ArrowUp')) && this.isGrounded) {
      this.vy = this.jumpForce;
      this.isGrounded = false;
    }

    // Gravity and vertical movement
    this.vy += this.gravity * dt;
    this.y += this.vy * dt;
    this.isGrounded = false;
    this.handleVerticalCollisions(level.platforms);

    // Shooting water
    if (this.shootCooldown > 0) this.shootCooldown -= deltaTime;

    if (input.isMouseDown && this.waterLevel > 0 && this.shootCooldown <= 0) {
      this.shootWater(input, cameraX);
      this.waterLevel = Math.max(0, this.waterLevel - 0.5);
      this.shootCooldown = 50; // 50ms between particles
    }

    // Update particles
    this.waterParticles.forEach(p => p.update(deltaTime));
    this.waterParticles = this.waterParticles.filter(p => p.life > 0);

    // Refill water if on ground
    if (this.isGrounded && !input.isMouseDown) {
      this.waterLevel = Math.min(100, this.waterLevel + 10 * dt); // 10 units per second
    }

    // World boundaries and Fall detection
    if (this.x < 0) this.x = 0;
    if (this.y > 2000) { // Increased death height for safety
      return true; // Return true to indicate death
    }
    return false;
  }

  private shootWater(input: Input, cameraX: number) {
    const startX = this.x + this.width / 2;
    const startY = this.y + 20;
    
    // Calculate angle towards mouse
    const targetX = input.mouseX + cameraX;
    const targetY = input.mouseY;
    const angle = Math.atan2(targetY - startY, targetX - startX);
    
    this.waterParticles.push(new WaterParticle(startX, startY, angle, 600)); // 600 px/sec
  }

  private handleHorizontalCollisions(platforms: Rect[]) {
    for (const p of platforms) {
      if (checkCollision(this, p)) {
        if (this.vx > 0) {
          this.x = p.x - this.width;
        } else if (this.vx < 0) {
          this.x = p.x + p.width;
        }
        this.vx = 0;
      }
    }
  }

  private handleVerticalCollisions(platforms: Rect[]) {
    for (const p of platforms) {
      if (checkCollision(this, p)) {
        if (this.vy > 0) {
          this.y = p.y - this.height;
          this.vy = 0;
          this.isGrounded = true;
        } else if (this.vy < 0) {
          this.y = p.y + p.height;
          this.vy = 0;
        }
      }
    }
  }

  public draw(ctx: CanvasRenderingContext2D, offsetX: number) {
    // Draw particles
    this.waterParticles.forEach(p => p.draw(ctx, offsetX));

    const drawX = this.x - offsetX;
    const drawY = this.y;
    const bob = Math.abs(this.vx) > 0 ? Math.sin(this.animationTimer * 2) * 4 : 0;

    ctx.save();
    
    // Flip if facing left
    if (this.facing === -1) {
      ctx.translate(drawX + this.width / 2, 0);
      ctx.scale(-1, 1);
      ctx.translate(-(drawX + this.width / 2), 0);
    }

    // Backpack (Water Tank)
    ctx.fillStyle = '#444';
    ctx.fillRect(drawX - 5, drawY + 15 + bob, 15, 30);
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 1;
    ctx.strokeRect(drawX - 5, drawY + 15 + bob, 15, 30);

    // Legs
    ctx.fillStyle = '#111';
    const legOffset = Math.sin(this.animationTimer * 4) * 10;
    ctx.fillRect(drawX + 5, drawY + 40 + (this.vx !== 0 ? legOffset : 0), 12, 20); // Left leg
    ctx.fillRect(drawX + 23, drawY + 40 + (this.vx !== 0 ? -legOffset : 0), 12, 20); // Right leg

    // Body (Suit)
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.roundRect(drawX, drawY + 10 + bob, this.width, 40, 5);
    ctx.fill();
    ctx.strokeStyle = '#005588';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Reflective stripes
    ctx.fillStyle = '#ffff00';
    ctx.fillRect(drawX, drawY + 25 + bob, this.width, 4);

    // Helmet
    ctx.fillStyle = '#ddd';
    ctx.beginPath();
    ctx.arc(drawX + this.width / 2, drawY + 10 + bob, 20, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = '#999';
    ctx.stroke();

    // Visor
    const grad = ctx.createLinearGradient(drawX + 15, drawY + bob, drawX + 40, drawY + 12 + bob);
    grad.addColorStop(0, '#333');
    grad.addColorStop(1, '#00aaff');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(drawX + 15, drawY + bob, 25, 12, 3);
    ctx.fill();

    // Hose (Simplified line)
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#222';
    ctx.beginPath();
    ctx.moveTo(drawX + 20, drawY + 35 + bob);
    ctx.lineTo(drawX + 45, drawY + 30 + bob);
    ctx.stroke();

    ctx.restore();
  }
}
