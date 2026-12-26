import { GeometricObject } from "./GeometricObject";
import { Triangle } from "./Triangle";
import { Rectangle } from "./Rectangle";

console.log("=== Task 1: Geometric Objects ===");

const defaultObject = new GeometricObject();
const customObject = new GeometricObject("blue", true);
console.log(defaultObject.toString());
console.log(customObject.toString());

const triangle = new Triangle(3, 4, 5, "red", true);
console.log(triangle.toString());
console.log(`Triangle area: ${triangle.getArea()}`);
console.log(`Triangle perimeter: ${triangle.getPerimeter()}`);
console.log(`Triangle color: ${triangle.getColor()}, filled: ${triangle.isFilled()}`);

const defaultTriangle = new Triangle();
console.log(defaultTriangle.toString());

const rectangle = new Rectangle(5, 8, "green", true);
console.log(rectangle.toString());
console.log(`Rectangle area: ${rectangle.getArea()}`);
console.log(`Rectangle perimeter: ${rectangle.getPerimeter()}`);
console.log(`Rectangle color: ${rectangle.getColor()}, filled: ${rectangle.isFilled()}`);

const defaultRectangle = new Rectangle();
console.log(defaultRectangle.toString());
