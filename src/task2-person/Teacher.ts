import { Person } from "./Person";

export class Teacher extends Person {
  private numCourses = 0;
  private courses: string[] = [];

  constructor(name: string, address: string) {
    super(name, address);
  }

  public addCourse(course: string): boolean {
    const normalizedCourse = course.trim();
    if (normalizedCourse.length === 0 || this.courses.includes(normalizedCourse)) {
      return false;
    }

    this.courses.push(normalizedCourse);
    this.numCourses = this.courses.length;
    return true;
  }

  public removeCourse(course: string): boolean {
    const index = this.courses.indexOf(course);
    if (index === -1) return false;

    this.courses.splice(index, 1);
    this.numCourses = this.courses.length;
    return true;
  }

  public override toString(): string {
    return `Teacher: ${this.name}, Address: ${this.address}, Number of courses: ${this.numCourses}`;
  }

  public getCourses(): string[] {
    return [...this.courses];
  }
}
