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
  private speed: number = 5;
  private jumpForce: number = -15;
  private gravity: number = 0.8;
  public isGrounded: boolean = false;

  public waterParticles: WaterParticle[] = [];
  public waterLevel: number = 100;
  private shootCooldown: number = 0;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  public update(deltaTime: number, input: Input, level: Level, cameraX: number) {
    // Horizontal movement
    if (input.isPressed('KeyA') || input.isPressed('ArrowLeft')) {
      this.vx = -this.speed;
    } else if (input.isPressed('KeyD') || input.isPressed('ArrowRight')) {
      this.vx = this.speed;
    } else {
      this.vx = 0;
    }

    // Move horizontally and check collisions
    this.x += this.vx;
    this.handleHorizontalCollisions(level.platforms);

    // Jump
    if ((input.isPressed('Space') || input.isPressed('KeyW') || input.isPressed('ArrowUp')) && this.isGrounded) {
      this.vy = this.jumpForce;
      this.isGrounded = false;
    }

    // Gravity and vertical movement
    this.vy += this.gravity;
    this.y += this.vy;
    this.isGrounded = false;
    this.handleVerticalCollisions(level.platforms);

    // Shooting water
    if (this.shootCooldown > 0) this.shootCooldown -= deltaTime;

    if (input.isMouseDown && this.waterLevel > 0 && this.shootCooldown <= 0) {
      this.shootWater(input, cameraX);
      this.waterLevel -= 0.5;
      this.shootCooldown = 50; // 50ms between particles
    }

    // Update particles
    this.waterParticles.forEach(p => p.update());
    this.waterParticles = this.waterParticles.filter(p => p.life > 0);

    // Refill water if on ground (for now)
    if (this.isGrounded && !input.isMouseDown) {
      this.waterLevel = Math.min(100, this.waterLevel + 0.2); // Slower refill
    }

    // World boundaries and Fall detection
    if (this.x < 0) this.x = 0;
    if (this.y > 1000) { // arbitrary death height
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
    
    this.waterParticles.push(new WaterParticle(startX, startY, angle, 12));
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

    // Draw player
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x - offsetX, this.y, this.width, this.height);
    
    // Draw "visor"
    ctx.fillStyle = '#fff';
    ctx.fillRect(this.x + 25 - offsetX, this.y + 10, 15, 10);
  }
}
