import { Shape } from "./Shape";
import { Rectangle } from "./Rectangle";
import { Triangle } from "./Triangle";

console.log("=== Task 3: Abstraction and Polymorphism ===");

const shapes: Shape[] = [
  new Rectangle(10, 5, "blue"),
  new Triangle(8, 6, "red"),
  new Rectangle(4, 3, "green"),
];

for (const shape of shapes) {
  console.log(shape.toString());
  console.log(`Area: ${shape.getArea()}`);
  console.log("---");
}
