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
      ctx.fillStyle = p.color || '#333';
      ctx.fillRect(p.x - offsetX, p.y, p.width, p.height);
    });
  }
}
