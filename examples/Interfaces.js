function greeter(person) {
    return "Hello, " + person.firstName + " " + person.lastName;
}
var user = {
    firstName: "Jane",
    lastName: "Doe",
    jump: function () { console.log("Jumping!"); }
};
console.log(greeter(user)); // (7)!
user.jump(); // (8)!
