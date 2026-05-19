export class SmokeParticle {
  public x: number;
  public y: number;
  private vx: number;
  private vy: number;
  public life: number = 100;
  private size: number;
  private rotation: number;
  private rotationSpeed: number;

  constructor(x: number, y: number) {
    this.x = x + (Math.random() - 0.5) * 40;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 40; // px/sec
    this.vy = -(Math.random() * 80 + 40); // px/sec
    this.size = Math.random() * 20 + 10;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 2; // rad/sec
  }

  public update(deltaTime: number) {
    const dt = deltaTime / 1000;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.life -= 50 * dt; // Units per sec
    this.size += 10 * dt; // Px per sec
    this.rotation += this.rotationSpeed * dt;
  }

  public draw(ctx: CanvasRenderingContext2D, offsetX: number) {
    ctx.save();
    ctx.translate(this.x - offsetX, this.y);
    ctx.rotate(this.rotation);
    ctx.fillStyle = `rgba(50, 50, 50, ${this.life / 200})`;
    ctx.beginPath();
    ctx.roundRect(-this.size / 2, -this.size / 2, this.size, this.size, this.size / 4);
    ctx.fill();
    ctx.restore();
  }
}
