export class GeometricObject {
  private color: string;
  private filled: boolean;

  constructor();
  constructor(color: string, filled: boolean);
  constructor(color = "white", filled = false) {
    this.color = color;
    this.filled = filled;
  }

  public getColor(): string {
    return this.color;
  }

  public setColor(color: string): void {
    this.color = color;
  }

  public isFilled(): boolean {
    return this.filled;
  }

  public setFilled(filled: boolean): void {
    this.filled = filled;
  }

  public toString(): string {
    return `GeometricObject: color = ${this.color}, filled = ${this.filled}`;
  }
}
