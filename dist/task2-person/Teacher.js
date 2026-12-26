"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Teacher = void 0;
const Person_1 = require("./Person");
class Teacher extends Person_1.Person {
    numCourses = 0;
    courses = [];
    constructor(name, address) {
        super(name, address);
    }
    addCourse(course) {
        const normalizedCourse = course.trim();
        if (normalizedCourse.length === 0 || this.courses.includes(normalizedCourse)) {
            return false;
        }
        this.courses.push(normalizedCourse);
        this.numCourses = this.courses.length;
        return true;
    }
    removeCourse(course) {
        const index = this.courses.indexOf(course);
        if (index === -1)
            return false;
        this.courses.splice(index, 1);
        this.numCourses = this.courses.length;
        return true;
    }
    toString() {
        return `Teacher: ${this.name}, Address: ${this.address}, Number of courses: ${this.numCourses}`;
    }
    getCourses() {
        return [...this.courses];
    }
}
exports.Teacher = Teacher;
