var Course = /** @class */ (function () {
    function Course(subject, grade) {
        this.subject = subject;
        this.grade = grade;
    }
    return Course;
}());
var Student = /** @class */ (function () {
    function Student(studentID, name, courses) {
        if (courses === void 0) { courses = []; }
        this.studentID = studentID;
        this.name = name;
        this.courses = courses;
    }
    Student.prototype.addCourse = function (subject, grade) {
        this.courses.push(new Course(subject, grade));
    };
    Student.prototype.getAverage = function () {
        if (this.courses.length === 0)
            return 0;
        var sum = this.courses.reduce(function (acc, c) { return acc + c.grade; }, 0);
        return sum / this.courses.length;
    };
    Student.prototype.showInfo = function () {
        console.log("ID: ".concat(this.studentID, ", Name: ").concat(this.name));
        this.courses.forEach(function (c) {
            console.log("   \u0E27\u0E34\u0E0A\u0E32: ".concat(c.subject, ", \u0E40\u0E01\u0E23\u0E14: ").concat(c.grade));
        });
        console.log("   \u0E40\u0E01\u0E23\u0E14\u0E40\u0E09\u0E25\u0E35\u0E48\u0E22: ".concat(this.getAverage().toFixed(2), "\n"));
    };
    return Student;
}());
var students = [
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
students.forEach(function (stu) { return stu.showInfo(); });
students[0].addCourse("Programming", 3.7);
students[1].addCourse("Programming", 3.9);
students[2].addCourse("Programming", 2.9);
console.log("=== หลังเพิ่มวิชา ===");
students.forEach(function (stu) { return stu.showInfo(); });
