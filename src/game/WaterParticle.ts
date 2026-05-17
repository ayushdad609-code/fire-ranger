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

  public update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.2; // Gravity for water
    this.life -= 2;
  }

  public draw(ctx: CanvasRenderingContext2D, offsetX: number) {
    ctx.fillStyle = `rgba(0, 170, 255, ${this.life / 100})`;
    ctx.beginPath();
    ctx.arc(this.x - offsetX, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}
