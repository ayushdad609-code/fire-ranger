export class Fire {
  public x: number;
  public y: number;
  public width: number;
  public height: number;
  public health: number = 100;
  public maxHealth: number = 100;
  private spreadTimer: number = 0;
  private spreadInterval: number = 5000; // Spread every 5 seconds

  private smokeTimer: number = 0;
  private flickerTimer: number = 0;

  constructor(x: number, y: number, width: number, height: number) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
  }

  public update(deltaTime: number): { spawnFire?: Fire, spawnSmoke?: boolean } {
    this.smokeTimer += deltaTime;
    this.flickerTimer += deltaTime * 0.01;
    this.spreadTimer += deltaTime;

    let spawnFire: Fire | undefined;
    let spawnSmoke = false;

    if (this.smokeTimer > 200) {
      this.smokeTimer = 0;
      spawnSmoke = true;
    }

    if (this.spreadTimer > this.spreadInterval) {
      this.spreadTimer = 0;
      if (Math.random() < 0.2) {
        const dir = Math.random() > 0.5 ? 1 : -1;
        spawnFire = new Fire(this.x + dir * 100, this.y, 60, 60);
      }
    }

    return { spawnFire, spawnSmoke };
  }

  public takeDamage(amount: number) {
    const oldHeight = this.height;
    this.health -= amount;
    this.width = (this.health / this.maxHealth) * 60;
    this.height = (this.health / this.maxHealth) * 60;
    this.y += (oldHeight - this.height);
  }

  public draw(ctx: CanvasRenderingContext2D, offsetX: number) {
    if (this.health <= 0) return;

    const drawX = this.x - offsetX;
    const drawY = this.y;

    // Outer glow
    const grad = ctx.createRadialGradient(
      drawX + this.width / 2, drawY + this.height / 2, 0,
      drawX + this.width / 2, drawY + this.height / 2, this.width * 1.5
    );
    grad.addColorStop(0, 'rgba(255, 100, 0, 0.4)');
    grad.addColorStop(1, 'rgba(255, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(drawX - this.width, drawY - this.height, this.width * 3, this.height * 3);

    // Flames
    for (let i = 0; i < 3; i++) {
      const flicker = Math.sin(this.flickerTimer + i * 2) * 10;
      const fWidth = this.width * (0.6 + i * 0.2);
      
      ctx.fillStyle = i === 0 ? '#ff4500' : i === 1 ? '#ff8c00' : '#ffea00';
      ctx.beginPath();
      ctx.moveTo(drawX + (this.width - fWidth) / 2, drawY + this.height);
      ctx.quadraticCurveTo(
        drawX + this.width / 2 + (Math.sin(this.flickerTimer) * 10), 
        drawY - flicker, 
        drawX + this.width - (this.width - fWidth) / 2, 
        drawY + this.height
      );
      ctx.fill();
    }
  }
}
