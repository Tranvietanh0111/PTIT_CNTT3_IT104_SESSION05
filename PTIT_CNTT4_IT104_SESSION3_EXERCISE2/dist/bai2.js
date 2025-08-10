class Student {
    constructor(value_Id, value_Age, value_Email) {
        this.id = value_Id;
        this.age = value_Age;
        this.email = value_Email;
    }
    showInfoStudent() {
        console.log(`ID sinh viên: ${this.id}, Tuổi: ${this.age}, Email: ${this.email}`);
    }
}
let students = [];
students.push(new Student(1, 18, "sv1@gmail.com"));
students.push(new Student(2, 18, "sv2@gmail.com"));
students.push(new Student(3, 18, "sv3@gmail.com"));
for (let student of students) {
    student.showInfoStudent();
}
