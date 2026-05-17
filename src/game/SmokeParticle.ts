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
    this.vx = (Math.random() - 0.5) * 1;
    this.vy = -(Math.random() * 2 + 1);
    this.size = Math.random() * 20 + 10;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.1;
  }

  public update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= 1;
    this.size += 0.2;
    this.rotation += this.rotationSpeed;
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
