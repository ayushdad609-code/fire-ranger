export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
  color?: string;
}

export class Level {
  public platforms: Rect[] = [];

  constructor() {
    // Basic starting floor
    this.platforms.push({ x: 0, y: 500, width: 2000, height: 100, color: '#333' });
    
    // Some elevated platforms
    this.platforms.push({ x: 400, y: 400, width: 200, height: 20, color: '#444' });
    this.platforms.push({ x: 700, y: 300, width: 200, height: 20, color: '#444' });
    this.platforms.push({ x: 1000, y: 200, width: 300, height: 20, color: '#444' });
    this.platforms.push({ x: 1400, y: 350, width: 200, height: 20, color: '#444' });
  }

  public draw(ctx: CanvasRenderingContext2D, offsetX: number) {
    this.platforms.forEach(p => {
      const drawX = p.x - offsetX;
      
      // Main platform body
      const grad = ctx.createLinearGradient(drawX, p.y, drawX, p.y + p.height);
      grad.addColorStop(0, '#333');
      grad.addColorStop(1, '#111');
      ctx.fillStyle = grad;
      ctx.fillRect(drawX, p.y, p.width, p.height);

      // Top edge texture (charred look - consistent)
      ctx.fillStyle = '#1a1a1a';
      for (let i = 0; i < p.width; i += 10) {
        // Use i and platform x to create a stable "random" height
        const h = ((i + p.x) % 7) + 2;
        ctx.fillRect(drawX + i, p.y, 6, h);
      }
      
      // Subtle ash details (consistent)
      ctx.fillStyle = 'rgba(100, 100, 100, 0.2)';
      for (let i = 0; i < p.width; i += 50) {
        const detailX = (i + p.x * 0.5) % p.width;
        const detailY = (i * 0.7 + p.y) % p.height;
        ctx.fillRect(drawX + detailX, p.y + detailY, 15, 2);
      }
    });
  }
}
