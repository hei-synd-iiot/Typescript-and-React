function add(x, y) {
    return x + y;
}
var subtract = function (x, y) {
    return x - y;
};
var multiply = function (x, y) { return x * y; }; // (3)!
function greet(name, greeting) {
    if (greeting === void 0) { greeting = "Hello"; }
    return "".concat(greeting, ", ").concat(name || "stranger");
}
greet("Alice"); // (5)!
greet(); // (6)!
function sum() {
    var numbers = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numbers[_i] = arguments[_i];
    }
    return numbers.reduce(function (acc, val) { return acc + val; }, 0);
}
console.log(sum(1, 2, 3)); // (8)!
