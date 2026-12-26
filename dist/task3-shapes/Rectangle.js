"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rectangle = void 0;
const Shape_1 = require("./Shape");
class Rectangle extends Shape_1.Shape {
    length;
    width;
    constructor(length, width, color = "white") {
        super(color);
        if (![length, width].every((value) => Number.isFinite(value) && value > 0)) {
            throw new Error("Rectangle length and width must be positive finite numbers.");
        }
        this.length = length;
        this.width = width;
    }
    getArea() {
        return this.length * this.width;
    }
    toString() {
        return `Rectangle: length = ${this.length}, width = ${this.width}, color = ${this.color}`;
    }
}
exports.Rectangle = Rectangle;
