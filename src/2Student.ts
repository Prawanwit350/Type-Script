class Course {
  subject: string;
  grade: number;

  constructor(subject: string, grade: number) {
    this.subject = subject;
    this.grade = grade;
  }
}

class Student {
  studentID: number;
  name: string;
  courses: Course[];

  constructor(studentID: number, name: string, courses: Course[] = []) {
    this.studentID = studentID;
    this.name = name;
    this.courses = courses;
  }

  addCourse(subject: string, grade: number): void {
    this.courses.push(new Course(subject, grade));
  }

  getAverage(): number {
    if (this.courses.length === 0) return 0;
    const sum = this.courses.reduce((acc, c) => acc + c.grade, 0);
    return sum / this.courses.length;
  }

  showInfo(): void {
    console.log(`ID: ${this.studentID}, Name: ${this.name}`);
    this.courses.forEach(c => {
      console.log(`   วิชา: ${c.subject}, เกรด: ${c.grade}`);
    });
    console.log(`   เกรดเฉลี่ย: ${this.getAverage().toFixed(2)}\n`);
  }
}

const students: Student[] = [
  new Student(101, "a", [
    new Course("Math", 3.5),
    new Course("Physics", 3.0),
    new Course("English", 2.8),
    new Course("History", 3.2),
  ]),
  new Student(102, "c", [
    new Course("Math", 4.0),
    new Course("Physics", 3.8),
    new Course("Chemistry", 3.5),
    new Course("PE", 4.0),
  ]),
  new Student(103, "b", [
    new Course("Math", 2.5),
    new Course("Biology", 2.8),
    new Course("English", 3.0),
    new Course("Art", 3.2),
  ])
];

console.log("=== ก่อนเพิ่มวิชา ===");
students.forEach(stu => stu.showInfo());

students[0]!.addCourse("Programming", 3.7);
students[1]!.addCourse("Programming", 3.9);
students[2]!.addCourse("Programming", 2.9);

console.log("=== หลังเพิ่มวิชา ===");
students.forEach(stu => stu.showInfo());
