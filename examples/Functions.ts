function add(x: number, y: number): number { // (1)!
    return x + y;
}

const subtract = function (x: number, y: number): number { // (2)!
    return x - y;
}

const multiply = (x: number, y: number): number => x*y; // (3)!

function greet(name?: string, greeting: string = "Hello"): string { // (4)!
    return `${greeting}, ${name || "stranger"}`;
}

greet("Alice"); // (5)!
greet(); // (6)!

function sum(...numbers: number[]): number { // (7)!
    return numbers.reduce((acc, val) => acc + val, 0);
}

console.log(sum(1, 2, 3)); // (8)!
