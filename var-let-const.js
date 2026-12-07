function add(a, b) {
  return a + b;
}
function subtract(a, b) {
  return a - b;
}
function multiply(a, b) {
  return a * b;
}

var result1 = add(10, 20);
let result2 = subtract(20, 10);
const result3 = multiply(10, 20);

// 1. Print all three variables
console.log("result1 (var):", result1);
console.log("result2 (let):", result2);
console.log("result3 (const):", result3);

// 2. Redeclaration in the same scope
var result1 = 999; // Allowed with var
console.log("result1 redeclared:", result1);
// let result2 = 888; // SyntaxError: Identifier 'result2' has already been declared
// const result3 = 777; // SyntaxError: Identifier 'result3' has already been declared

// 3. Reassignment
result1 = 50; // Allowed
result2 = 25; // Allowed
// result3 = 100; // TypeError: Assignment to constant variable.