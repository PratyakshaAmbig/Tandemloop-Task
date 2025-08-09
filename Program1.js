class Calculator {
    constructor(a, b, operation) {
        this.a = a;
        this.b = b;
        this.operation = operation.toLowerCase(); // Handle case-insensitivity
    }

    calculate() {
        switch (this.operation) {
            case 'addition':
                return this.a + this.b;
            case 'subtraction':
                return this.a - this.b;
            case 'multiplication':
                return this.a * this.b;
            case 'division':
                if (this.b === 0) {
                    return "Error: Division by zero is not allowed.";
                }
                return this.a / this.b;
            default:
                return "Error: Invalid operation.";
        }
    }
}

// Example usage:
const calc1 = new Calculator(10, 5, 'Addition');
console.log(calc1.calculate()); // 15

const calc2 = new Calculator(10, 0, 'Division');
console.log(calc2.calculate()); // Error: Division by zero is not allowed.

const calc3 = new Calculator(7.5, 2.5, 'Multiplication');
console.log(calc3.calculate()); // 18.75
