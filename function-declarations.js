// Calling function declarations before their definitions
const sum = add(20, 10);
const difference = subtract(20, 10);
const product = multiply(20, 10);
const quotient = divide(20, 10);

console.log("Addition:", sum);
console.log("Subtraction:", difference);
console.log("Multiplication:", product);
console.log("Division:", quotient);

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
  return a / b;
}