import { GeometricObject } from "./GeometricObject";

export class Rectangle extends GeometricObject {
  private width: number;
  private height: number;

  constructor();
  constructor(width: number, height: number, color?: string, filled?: boolean);
  constructor(width = 1.0, height = 1.0, color = "white", filled = false) {
    super(color, filled);
    if (![width, height].every((value) => Number.isFinite(value) && value > 0)) {
      throw new Error("Rectangle width and height must be positive finite numbers.");
    }
    this.width = width;
    this.height = height;
  }

  public getArea(): number {
    return this.width * this.height;
  }

  public getPerimeter(): number {
    return 2 * (this.width + this.height);
  }

  public override toString(): string {
    return `Rectangle: height = ${this.height}, width = ${this.width}`;
  }
}
