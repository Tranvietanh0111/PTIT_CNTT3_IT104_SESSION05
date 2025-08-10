class Employee {
    constructor(value_Name, value_Company, value_Phone) {
        this.name = value_Name;
        this.company = value_Company;
        this.phone = value_Phone;
    }
    printInfo() {
        console.log(` Tên: ${this.name}`);
        console.log(` Tên Công Ty: ${this.company}`);
        console.log(` SĐT: ${this.phone}`);
    }
}
let emp1 = new Employee("Việt Anh Trần", "OKeyVIP", "012345678");
emp1.printInfo();
