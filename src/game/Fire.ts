export class Fire {
  public x: number;
  public y: number;
  public width: number;
  public height: number;
  public health: number = 100;
  public maxHealth: number = 100;
  private spreadTimer: number = 0;
  private spreadInterval: number = 5000; // Spread every 5 seconds

  constructor(x: number, y: number, width: number, height: number) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
  }

  public update(deltaTime: number) {
    // Fire growth logic
    this.spreadTimer += deltaTime;
    if (this.spreadTimer > this.spreadInterval) {
      this.spreadTimer = 0;
      // Potential spread logic here
    }

    // Flicker effect logic could go here
  }

  public takeDamage(amount: number) {
    this.health -= amount;
    this.width = (this.health / this.maxHealth) * this.width;
    this.height = (this.health / this.maxHealth) * this.height;
  }

  public draw(ctx: CanvasRenderingContext2D, offsetX: number) {
    if (this.health <= 0) return;

    // Outer glow
    ctx.shadowBlur = 15;
    ctx.shadowColor = 'rgba(255, 69, 0, 0.8)';
    
    // Core fire
    ctx.fillStyle = `rgba(255, ${Math.random() * 100 + 50}, 0, 0.8)`;
    ctx.fillRect(this.x - offsetX, this.y, this.width, this.height);
    
    // Reset shadow
    ctx.shadowBlur = 0;
  }
}
