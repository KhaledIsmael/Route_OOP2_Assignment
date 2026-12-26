import { Shape } from "./Shape";

export class Rectangle extends Shape {
  private length: number;
  private width: number;

  constructor(length: number, width: number, color = "white") {
    super(color);
    if (![length, width].every((value) => Number.isFinite(value) && value > 0)) {
      throw new Error("Rectangle length and width must be positive finite numbers.");
    }
    this.length = length;
    this.width = width;
  }

  public override getArea(): number {
    return this.length * this.width;
  }

  public override toString(): string {
    return `Rectangle: length = ${this.length}, width = ${this.width}, color = ${this.color}`;
  }
}
