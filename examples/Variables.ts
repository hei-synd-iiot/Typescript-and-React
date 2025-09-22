let isDone: boolean = false // (1)!
let decimal = 6; // (2)!
let color: string = "blue"; // (3)
let list: number[] = [1, 2, 3]; // (4)!
let x: [string, number]; x = ["hello", 10]; // (5)!
enum Color {Red, Green, Blue}; // (6)!
let c: Color = Color.Green; // (7)!
let notSure: any = 4; // (8)!
notSure = "maybe a string instead"; // (9)!
function warnUser(): void { // (10)!
    console.log("This is my warning message");
}
