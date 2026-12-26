"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
const Person_1 = require("./Person");
class Student extends Person_1.Person {
    numCourses = 0;
    courses = [];
    grades = [];
    constructor(name, address) {
        super(name, address);
    }
    addCourseGrade(course, grade) {
        if (course.trim().length === 0) {
            throw new Error("Course name cannot be empty.");
        }
        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("Grade must be a number between 0 and 100.");
        }
        const existingIndex = this.courses.indexOf(course);
        if (existingIndex >= 0) {
            this.grades[existingIndex] = grade;
            return;
        }
        this.courses.push(course);
        this.grades.push(grade);
        this.numCourses = this.courses.length;
    }
    printGrades() {
        if (this.numCourses === 0) {
            console.log(`${this.name} has no course grades yet.`);
            return;
        }
        console.log(`Grades for ${this.name}:`);
        this.courses.forEach((course, index) => {
            console.log(`- ${course}: ${this.grades[index]}`);
        });
    }
    getAverageGrades() {
        if (this.numCourses === 0)
            return 0;
        return this.grades.reduce((total, grade) => total + grade, 0) / this.numCourses;
    }
    toString() {
        return `Student: ${this.name}, Address: ${this.address}, Number of courses: ${this.numCourses}`;
    }
}
exports.Student = Student;
