// 1. Calling before initialization -> throws ReferenceError
try {
  console.log(add(20, 10));
} catch (err) {
  console.log("Error before init (add):", err.name, "-", err.message);
}

// 2. Function expressions with const
const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  return a / b;
};

// 3. Calling after initialization -> succeeds
console.log("Addition:", add(20, 10));
console.log("Subtraction:", subtract(20, 10));
console.log("Multiplication:", multiply(20, 10));
console.log("Division:", divide(20, 10));