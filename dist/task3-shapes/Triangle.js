"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Triangle = void 0;
const Shape_1 = require("./Shape");
class Triangle extends Shape_1.Shape {
    base;
    height;
    constructor(base, height, color = "white") {
        super(color);
        if (![base, height].every((value) => Number.isFinite(value) && value > 0)) {
            throw new Error("Triangle base and height must be positive finite numbers.");
        }
        this.base = base;
        this.height = height;
    }
    getArea() {
        return (this.base * this.height) / 2;
    }
    toString() {
        return `Triangle: base = ${this.base}, height = ${this.height}, color = ${this.color}`;
    }
}
exports.Triangle = Triangle;
