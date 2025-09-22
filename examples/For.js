for (var i = 0; i < 5; i++) { // (1)!
    console.log(i);
}
var a = [1, 2, 3, 4];
for (var _i = 0, a_1 = a; _i < a_1.length; _i++) { // (2)!
    var i = a_1[_i];
    console.log(i);
}
var o = { a: 1, b: 2, c: 3 };
for (var k in o) { // (3)!
    console.log(k, o[k]);
}
