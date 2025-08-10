class Employee {
    public name:string;
    protected company: string;
    private phone: string;

    constructor (value_Name: string,value_Company: string,value_Phone: string) {
        this.name = value_Name;
        this.company = value_Company;
        this.phone = value_Phone;
    }

    public printInfo () {
        console.log(` Tên: ${this.name}`);
        console.log(` Tên Công Ty: ${this.company}`);
        console.log(` SĐT: ${this.phone}`);
    }
}

let emp1 = new Employee("Việt Anh Trần", "OKeyVIP", "012345678");
emp1.printInfo();