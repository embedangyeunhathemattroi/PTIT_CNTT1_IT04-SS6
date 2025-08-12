// Lớp trừu tượng Shape (abstract class)

abstract class Shape {
    // Thuộc tính tên của hình
    name: string;

    // Constructor khởi tạo tên hình
    constructor(name: string) { // 
        this.name = name;
    }

    // Phương thức trả về tên hình
    getName(): string {
        return this.name;
    }

    // Phương thức trừu tượng: các lớp con bắt buộc phải override
    abstract getSize(): void;
}

// Lớp Rectangle (hình chữ nhật) kế thừa từ Shape
class Rectangle extends Shape {
    // Thuộc tính chiều rộng và chiều cao
    width: number;
    height: number;

    // Constructor khởi tạo chiều rộng, chiều cao và tên
    constructor(name: string, width: number, height: number) {
        super(name); // Gọi constructor của lớp cha (Shape)
        this.width = width;
        this.height = height;
    }

    // Ghi đè phương thức getSize() từ Shape
    getSize(): void {
        console.log(`Chiều rộng: ${this.width}, Chiều cao: ${this.height}`);
    }
}

// Khởi tạo một đối tượng hình chữ nhật
const rectangle = new Rectangle("My Rectangle", 5, 10);

// Gọi phương thức getName()
console.log(rectangle.getName()); // In ra: My Rectangle

// Gọi phương thức getSize()
rectangle.getSize(); // In ra: Chiều rộng: 5, Chiều cao: 10
