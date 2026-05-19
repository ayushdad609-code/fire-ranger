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
    this.vx = -(Math.random() * 100 + 50); // Drift left (px/sec)
    this.vy = Math.random() * 50 + 20;   // Drift down (px/sec)
    this.life = Math.random() * 100 + 100;
    this.size = Math.random() * 3 + 1;
  }

  public update(canvasWidth: number, canvasHeight: number, cameraX: number, deltaTime: number) {
    const dt = deltaTime / 1000;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.life -= 10 * dt; // Life reduction in units/sec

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
