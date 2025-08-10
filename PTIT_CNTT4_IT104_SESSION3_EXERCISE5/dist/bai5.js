class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getWidth() {
        return this.width;
    }
    setWidth(width) {
        this.width = width;
    }
    getHeight() {
        return this.height;
    }
    setHeight(height) {
        this.height = height;
    }
    getArea() {
        return this.width * this.height;
    }
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}
let HCN = new Rectangle(2, 3);
console.log(` Chiểu rộng HCN: `, HCN.getWidth());
console.log(` Chiểu dài HCN: `, HCN.getHeight());
console.log(` Chu vi HCN: `, HCN.getPerimeter());
console.log(` Diện tích HNC: `, HCN.getArea());
HCN.setWidth(5);
HCN.setHeight(10);
console.log(` Chiểu rộng HCN: `, HCN.getWidth());
console.log(` Chiểu dài HCN: `, HCN.getHeight());
console.log(` Chu vi HCN: `, HCN.getPerimeter());
console.log(` Diện tích HNC: `, HCN.getArea());
