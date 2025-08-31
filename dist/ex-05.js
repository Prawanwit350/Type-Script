"use strict";
// user.ts 
Object.defineProperty(exports, "__esModule", { value: true });
exports.sayHello = sayHello;
function sayHello(u) {
    console.log("Hello ".concat(u.name, ", age ").concat(u.age));
}
// main.ts 
var user_1 = require("./user");
var me = { name: "Attawit", age: 30 };
(0, user_1.sayHello)(me);
