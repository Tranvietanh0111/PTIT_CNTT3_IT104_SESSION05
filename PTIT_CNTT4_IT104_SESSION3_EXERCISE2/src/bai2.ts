class Student {
    id:number;
    age:number;
    email:string;

    constructor (value_Id: number, value_Age: number, value_Email: string) {
        this.id = value_Id;
        this.age = value_Age;
        this.email = value_Email;
    }
    showInfoStudent () {
        console.log(`ID sinh viên: ${this.id}, Tuổi: ${this.age}, Email: ${this.email}`);
    }
}

let students: Student[] = [];

students.push(new Student (1, 18, "sv1@gmail.com"));
students.push(new Student (2, 18, "sv2@gmail.com"));
students.push(new Student (3, 18, "sv3@gmail.com"));

for (let student of students) {
    student.showInfoStudent();
}