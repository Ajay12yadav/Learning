const calculatorName = "Smart Calculator";
let firstNumber = 20;
let secondNumber = 10;

// 6. Call Function Declaration before its declaration
const sumResult = add(firstNumber, secondNumber);
var divisionResult; // Stored using var

// 2 & 7. Function Expressions with const (called after initialization)
const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  if (b === 0) {
    throw new Error("Division by zero is not allowed.");
  }
  return a / b;
};

const differenceResult = subtract(firstNumber, secondNumber);
const productResult = multiply(firstNumber, secondNumber);

try {
  divisionResult = divide(firstNumber, secondNumber);
} catch (err) {
  divisionResult = `Error: ${err.message}`;
}

console.log(`Calculator: ${calculatorName}`);
console.log(`First Number: ${firstNumber}`);
console.log(`Second Number: ${secondNumber}`);
console.log(`Addition: ${sumResult}`);
console.log(`Subtraction: ${differenceResult}`);
console.log(`Multiplication: ${productResult}`);
console.log(`Division: ${divisionResult}`);

// 1. Function Declaration for addition
function add(a, b) {
  return a + b;
}