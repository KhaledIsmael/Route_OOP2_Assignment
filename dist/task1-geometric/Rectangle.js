"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rectangle = void 0;
const GeometricObject_1 = require("./GeometricObject");
class Rectangle extends GeometricObject_1.GeometricObject {
    width;
    height;
    constructor(width = 1.0, height = 1.0, color = "white", filled = false) {
        super(color, filled);
        if (![width, height].every((value) => Number.isFinite(value) && value > 0)) {
            throw new Error("Rectangle width and height must be positive finite numbers.");
        }
        this.width = width;
        this.height = height;
    }
    getArea() {
        return this.width * this.height;
    }
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
    toString() {
        return `Rectangle: height = ${this.height}, width = ${this.width}`;
    }
}
exports.Rectangle = Rectangle;
