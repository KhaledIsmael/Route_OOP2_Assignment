import { Shape } from "./Shape";

export class Triangle extends Shape {
  private base: number;
  private height: number;

  constructor(base: number, height: number, color = "white") {
    super(color);
    if (![base, height].every((value) => Number.isFinite(value) && value > 0)) {
      throw new Error("Triangle base and height must be positive finite numbers.");
    }
    this.base = base;
    this.height = height;
  }

  public override getArea(): number {
    return (this.base * this.height) / 2;
  }

  public override toString(): string {
    return `Triangle: base = ${this.base}, height = ${this.height}, color = ${this.color}`;
  }
}
