"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Rectangle_1 = require("./Rectangle");
const Triangle_1 = require("./Triangle");
console.log("=== Task 3: Abstraction and Polymorphism ===");
const shapes = [
    new Rectangle_1.Rectangle(10, 5, "blue"),
    new Triangle_1.Triangle(8, 6, "red"),
    new Rectangle_1.Rectangle(4, 3, "green"),
];
for (const shape of shapes) {
    console.log(shape.toString());
    console.log(`Area: ${shape.getArea()}`);
    console.log("---");
}
