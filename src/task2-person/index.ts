import { Student } from "./Student";
import { Teacher } from "./Teacher";

console.log("=== Task 2: Person, Student and Teacher ===");

const student = new Student("Khaled", "Mansoura, Egypt");
student.addCourseGrade("OOP", 95);
student.addCourseGrade("TypeScript", 90);
student.addCourseGrade("Database", 88);
console.log(student.toString());
student.printGrades();
console.log(`Average grade: ${student.getAverageGrades().toFixed(2)}`);

console.log();

const teacher = new Teacher("Mona", "Cairo, Egypt");
console.log(teacher.toString());
console.log(`Add OOP: ${teacher.addCourse("OOP")}`);
console.log(`Add OOP again: ${teacher.addCourse("OOP")}`);
console.log(`Add TypeScript: ${teacher.addCourse("TypeScript")}`);
console.log(`Courses: ${teacher.getCourses().join(", ")}`);
console.log(`Remove Database (not present): ${teacher.removeCourse("Database")}`);
console.log(`Remove OOP: ${teacher.removeCourse("OOP")}`);
console.log(`Courses after removal: ${teacher.getCourses().join(", ")}`);
console.log(teacher.toString());
