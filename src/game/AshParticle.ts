export class AshParticle {
  public x: number;
  public y: number;
  private vx: number;
  private vy: number;
  public life: number;
  private size: number;

  constructor(canvasWidth: number, canvasHeight: number) {
    this.x = Math.random() * canvasWidth * 2; // Spread across level
    this.y = Math.random() * canvasHeight;
    this.vx = -(Math.random() * 2 + 1); // Drift left
    this.vy = Math.random() * 1 + 0.5;   // Drift down
    this.life = Math.random() * 100 + 100;
    this.size = Math.random() * 3 + 1;
  }

  public update(canvasWidth: number, canvasHeight: number, cameraX: number) {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= 0.5;

    // Respawn logic
    if (this.life <= 0 || this.y > canvasHeight || this.x < cameraX - 100) {
      this.x = cameraX + canvasWidth + 100;
      this.y = Math.random() * canvasHeight;
      this.life = Math.random() * 100 + 100;
    }
  }

  public draw(ctx: CanvasRenderingContext2D, offsetX: number) {
    ctx.fillStyle = `rgba(150, 150, 150, ${this.life / 200})`;
    ctx.fillRect(this.x - offsetX, this.y, this.size, this.size);
  }
}
