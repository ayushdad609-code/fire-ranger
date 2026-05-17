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

  public update(deltaTime: number): Fire | null {
    // Fire growth and spread logic
    this.spreadTimer += deltaTime;
    if (this.spreadTimer > this.spreadInterval) {
      this.spreadTimer = 0;
      // 20% chance to spread to a random direction
      if (Math.random() < 0.2) {
        const dir = Math.random() > 0.5 ? 1 : -1;
        return new Fire(this.x + dir * 100, this.y, this.width, this.height);
      }
    }
    return null;
  }

  public takeDamage(amount: number) {
    const oldHeight = this.height;
    this.health -= amount;
    this.width = (this.health / this.maxHealth) * 60; // Base width 60
    this.height = (this.health / this.maxHealth) * 60; // Base height 60
    
    // Maintain base Y position
    this.y += (oldHeight - this.height);
  }

  public draw(ctx: CanvasRenderingContext2D, offsetX: number) {
    if (this.health <= 0) return;

    // Use gradients instead of shadowBlur for performance
    const grad = ctx.createRadialGradient(
      this.x + this.width / 2 - offsetX, this.y + this.height / 2, 0,
      this.x + this.width / 2 - offsetX, this.y + this.height / 2, this.width
    );
    grad.addColorStop(0, `rgba(255, ${Math.random() * 100 + 155}, 0, 0.9)`);
    grad.addColorStop(1, 'rgba(255, 69, 0, 0)');

    ctx.fillStyle = grad;
    ctx.fillRect(this.x - offsetX - this.width/2, this.y - this.height/2, this.width * 2, this.height * 2);
    
    // Core fire
    ctx.fillStyle = `rgba(255, ${Math.random() * 100 + 50}, 0, 0.8)`;
    ctx.fillRect(this.x - offsetX, this.y, this.width, this.height);
  }
}
