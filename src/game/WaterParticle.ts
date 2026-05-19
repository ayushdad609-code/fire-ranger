export class WaterParticle {
  public x: number;
  public y: number;
  private vx: number;
  private vy: number;
  public life: number = 100;
  public radius: number = 4;

  constructor(x: number, y: number, angle: number, speed: number) {
    this.x = x;
    this.y = y;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
  }

  public update(deltaTime: number) {
    const dt = deltaTime / 1000;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.vy += 1000 * dt; // Gravity in px/sec^2
    this.life -= 120 * dt; // Life reduction in units/sec
  }

  public draw(ctx: CanvasRenderingContext2D, offsetX: number) {
    ctx.save();
    ctx.translate(this.x - offsetX, this.y);
    const angle = Math.atan2(this.vy, this.vx);
    ctx.rotate(angle);
    
    ctx.fillStyle = `rgba(0, 170, 255, ${this.life / 100})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, this.radius * 2, this.radius, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
  }
}
