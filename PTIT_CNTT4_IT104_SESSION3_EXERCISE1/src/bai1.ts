class Vehicle {
    name:string;
    year: number;
    company: string;

    constructor(value_Name: string, value_Year: number, value_Company: string) {
        this.name = value_Name;
        this.year = value_Year;
        this.company = value_Company;
    }
    showInfo() {
        console.log(`Tên: ${this.name}, Năm sản xuất: ${this.year}, Hãng: ${this.company}`);
        
    }
}

let vehicle1 = new Vehicle("C300", 2025, "Mẹc");
let vehicle2 = new Vehicle("G63", 2025, "Mẹc");

vehicle1.showInfo();
vehicle2.showInfo();