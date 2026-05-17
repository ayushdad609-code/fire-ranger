export class Input {
  public keys: Set<string> = new Set();
  public mouseX: number = 0;
  public mouseY: number = 0;
  public isMouseDown: boolean = false;

  private handleKeyDown = (e: KeyboardEvent) => this.keys.add(e.code);
  private handleKeyUp = (e: KeyboardEvent) => this.keys.delete(e.code);
  private handleMouseMove = (e: MouseEvent) => {
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;
  };
  private handleMouseDown = () => this.isMouseDown = true;
  private handleMouseUp = () => this.isMouseDown = false;

  constructor() {
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('mousemove', this.handleMouseMove);
    window.addEventListener('mousedown', this.handleMouseDown);
    window.addEventListener('mouseup', this.handleMouseUp);
  }

  public cleanup() {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('mousedown', this.handleMouseDown);
    window.removeEventListener('mouseup', this.handleMouseUp);
  }

  public isPressed(code: string): boolean {
    return this.keys.has(code);
  }
}
