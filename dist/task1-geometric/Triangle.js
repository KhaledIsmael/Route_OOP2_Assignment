"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Triangle = void 0;
const GeometricObject_1 = require("./GeometricObject");
class Triangle extends GeometricObject_1.GeometricObject {
    side1;
    side2;
    side3;
    constructor(side1 = 1.0, side2 = 1.0, side3 = 1.0, color = "white", filled = false) {
        super(color, filled);
        this.validateSides(side1, side2, side3);
        this.side1 = side1;
        this.side2 = side2;
        this.side3 = side3;
    }
    validateSides(a, b, c) {
        if (![a, b, c].every((side) => Number.isFinite(side) && side > 0)) {
            throw new Error("Triangle sides must be positive finite numbers.");
        }
        if (a + b <= c || a + c <= b || b + c <= a) {
            throw new Error("The supplied side lengths do not form a valid triangle.");
        }
    }
    getArea() {
        const s = this.getPerimeter() / 2;
        return Math.sqrt(s * (s - this.side1) * (s - this.side2) * (s - this.side3));
    }
    getPerimeter() {
        return this.side1 + this.side2 + this.side3;
    }
    toString() {
        return `Triangle: side1 = ${this.side1}, side2 = ${this.side2}, side3 = ${this.side3}`;
    }
}
exports.Triangle = Triangle;
