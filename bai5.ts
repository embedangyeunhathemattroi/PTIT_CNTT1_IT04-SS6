
interface ChangeSpeed {
    speedUp(amount: number): void;   // Tăng tốc
    slowDown(amount: number): void;  // Giảm tốc
    stop(): void;                    // Dừng xe
}


class Vehicle implements ChangeSpeed {
    // Thuộc tính private: chỉ được truy cập bên trong class
    private speed: number;

    // Constructor khởi tạo tốc độ ban đầu
    constructor(initialSpeed: number = 0) {
        this.speed = initialSpeed;
    }

    // Tăng tốc
    speedUp(amount: number): void {
        this.speed += amount; // Cộng thêm vào tốc độ hiện tại
        console.log(`🚗 Tăng tốc +${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }

    // Giảm tốc
    slowDown(amount: number): void {
        this.speed -= amount; // Giảm tốc độ
        if (this.speed < 0) this.speed = 0; // Không để tốc độ âm
        console.log(` Giảm tốc -${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }

    // Dừng xe
    stop(): void {
        this.speed = 0; // Tốc độ = 0
        console.log(` Dừng xe. Tốc độ hiện tại: ${this.speed} km/h`);
    }
}

const myCar = new Vehicle(10); // Xe bắt đầu với tốc độ 10 km/h

myCar.speedUp(20);   // Tăng tốc 20 km/h
myCar.slowDown(15);  // Giảm tốc 15 km/h
myCar.stop();        // Dừng xe
