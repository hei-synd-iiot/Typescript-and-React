interface Person { // (1)!
    firstName: string; // (2)!
    lastName: string;
}

interface Jumper extends Person { // (3)!
    jump(): void; // (4)!
}

function greeter(person: Person) { // (5)!
    return "Hello, " + person.firstName + " " + person.lastName;
}

let user     = { // (6)!
    firstName: "Jane",
    lastName: "Doe",
    jump() { console.log("Jumping!"); }
};

console.log(greeter(user)); // (7)!
(user as Jumper).jump(); // (8)!
