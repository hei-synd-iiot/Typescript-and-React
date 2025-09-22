for (let i = 0; i < 5; i++) { // (1)!
    console.log(i);
}

let a = [1, 2, 3, 4];
for (let i of a) { // (2)!
    console.log(i);
}

let o = { a: 1, b: 2, c: 3 };
for (let k in o) { // (3)!
    console.log(k, o[k]);
}
