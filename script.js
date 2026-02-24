// JavaScript calculator functionality

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b !== 0) {
        return a / b;
    } else {
        throw new Error('Cannot divide by zero');
    }
}

// Example usage
console.log('Addition:', add(5, 3)); // Addition: 8
console.log('Subtraction:', subtract(5, 3)); // Subtraction: 2
console.log('Multiplication:', multiply(5, 3)); // Multiplication: 15
console.log('Division:', divide(5, 0)); // Error handling for division by zero