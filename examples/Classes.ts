class Animal { // (1)!
    private readonly name: string; // (2)!

    constructor(name: string) { // (3)!
        this.name = name;
    }

    public move(distanceInMeters: number = 0) { // (4)!
        console.log(`${this.name} moved ${distanceInMeters}m.`);
    }
}

let dog = new Animal("Dog"); // (5)!
dog.move(10); // (6)!