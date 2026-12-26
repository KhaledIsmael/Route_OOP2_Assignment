"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Shape = void 0;
class Shape {
    color;
    constructor(color = "white") {
        this.color = color;
    }
    getColor() {
        return this.color;
    }
}
exports.Shape = Shape;
