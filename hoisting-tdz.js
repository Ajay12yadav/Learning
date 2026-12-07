// Experiment A - var
console.log("Exp A before declaration:", typeof x === "undefined" ? undefined : x);
var x = 100;

// Experiment B - let (wrapped in try/catch so script continues)
try {
  console.log(y);
} catch (err) {
  console.log("Exp B error:", err.name, "-", err.message);
}
let y = 200;

// Experiment C - const (wrapped in try/catch so script continues)
try {
  console.log(z);
} catch (err) {
  console.log("Exp C error:", err.name, "-", err.message);
}
const z = 300;