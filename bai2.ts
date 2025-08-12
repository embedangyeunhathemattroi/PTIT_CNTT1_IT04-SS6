
abstract class Job {
    // Thuộc tính chung của mọi công việc
    type: string;

    // Hàm tạo (constructor) để gán giá trị cho thuộc tính
    constructor(type: string) {
        this.type = type;
    }

    // Phương thức in ra loại công việc
    printType(): void {
        console.log(`Loại công việc: ${this.type}`);
    }

    // Phương thức abstract -> các lớp con bắt buộc phải viết lại
    abstract calculateSalary(): number;
}


class FulltimeJob extends Job {
    // Lương cố định
    private fixedSalary: number = 10000000;

    constructor() {
        // Gọi lại constructor của Job với type = "Fulltime"
        super("Fulltime");
    }

    // Viết lại phương thức abstract để tính lương
    calculateSalary(): number {
        return this.fixedSalary;
    }
}


class ParttimeJob extends Job {
    // Số giờ làm việc
    workingHour: number;

    constructor(workingHour: number) {
        // Gọi lại constructor của Job với type = "Parttime"
        super("Parttime");
        this.workingHour = workingHour;
    }

    // Viết lại phương thức abstract để tính lương
    calculateSalary(): number {
        return this.workingHour * 30000; // 30.000 VNĐ mỗi giờ
    }
}


const job1 = new FulltimeJob();     // Tạo đối tượng fulltime
const job2 = new ParttimeJob(80);   // Tạo đối tượng parttime (80 giờ làm việc)

// In thông tin lương
job1.printType();
console.log(`Lương: ${job1.calculateSalary().toLocaleString()} VNĐ\n`);

job2.printType();
console.log(`Lương: ${job2.calculateSalary().toLocaleString()} VNĐ`);
