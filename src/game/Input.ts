export class Input {
  public keys: Set<string> = new Set();
  public mouseX: number = 0;
  public mouseY: number = 0;
  public isMouseDown: boolean = false;

  constructor() {
    window.addEventListener('keydown', (e) => this.keys.add(e.code));
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    
    window.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });

    window.addEventListener('mousedown', () => this.isMouseDown = true);
    window.addEventListener('mouseup', () => this.isMouseDown = false);
  }

  public isPressed(code: string): boolean {
    return this.keys.has(code);
  }
}
