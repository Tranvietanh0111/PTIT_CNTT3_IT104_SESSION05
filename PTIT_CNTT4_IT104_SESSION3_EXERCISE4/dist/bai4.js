class Vehicle {
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    showInfo() {
        console.log(`${this.name}`);
        console.log((`${this.year}`));
        console.log(`${this.company}`);
    }
}
let vehicle1 = new Vehicle("Việt Anh Trần", 2006, "Hưng Yên 2");
vehicle1.showInfo();
