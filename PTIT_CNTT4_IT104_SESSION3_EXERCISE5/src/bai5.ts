class Rectangle {
    private width: number;
    private height: number;

    constructor (width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    public getWidth(): number {
        return this.width;
    }

    public setWidth (width: number):void {
        this.width = width;
    }

    public getHeight(): number {
        return this.height;
    }

    public setHeight(height: number): void {
        this.height = height;
    }

    public getArea():number {
        return this.width * this.height
    }

    public getPerimeter():number {
        return 2* (this.width + this.height);
    }
}

let HCN = new Rectangle(2,3);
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