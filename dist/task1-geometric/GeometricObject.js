"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeometricObject = void 0;
class GeometricObject {
    color;
    filled;
    constructor(color = "white", filled = false) {
        this.color = color;
        this.filled = filled;
    }
    getColor() {
        return this.color;
    }
    setColor(color) {
        this.color = color;
    }
    isFilled() {
        return this.filled;
    }
    setFilled(filled) {
        this.filled = filled;
    }
    toString() {
        return `GeometricObject: color = ${this.color}, filled = ${this.filled}`;
    }
}
exports.GeometricObject = GeometricObject;
