import { GeometricObject } from "./GeometricObject";

export class Triangle extends GeometricObject {
  private side1: number;
  private side2: number;
  private side3: number;

  constructor();
  constructor(side1: number, side2: number, side3: number);
  constructor(side1: number, side2: number, side3: number, color: string, filled: boolean);
  constructor(
    side1 = 1.0,
    side2 = 1.0,
    side3 = 1.0,
    color = "white",
    filled = false
  ) {
    super(color, filled);
    this.validateSides(side1, side2, side3);
    this.side1 = side1;
    this.side2 = side2;
    this.side3 = side3;
  }

  private validateSides(a: number, b: number, c: number): void {
    if (![a, b, c].every((side) => Number.isFinite(side) && side > 0)) {
      throw new Error("Triangle sides must be positive finite numbers.");
    }
    if (a + b <= c || a + c <= b || b + c <= a) {
      throw new Error("The supplied side lengths do not form a valid triangle.");
    }
  }

  public getArea(): number {
    const s = this.getPerimeter() / 2;
    return Math.sqrt(s * (s - this.side1) * (s - this.side2) * (s - this.side3));
  }

  public getPerimeter(): number {
    return this.side1 + this.side2 + this.side3;
  }

  public override toString(): string {
    return `Triangle: side1 = ${this.side1}, side2 = ${this.side2}, side3 = ${this.side3}`;
  }
}
