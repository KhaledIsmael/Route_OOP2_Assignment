export abstract class Shape {
  protected color: string;

  constructor(color = "white") {
    this.color = color;
  }

  public getColor(): string {
    return this.color;
  }

  public abstract getArea(): number;

  public abstract toString(): string;
}
