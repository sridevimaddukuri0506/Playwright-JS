/*
Assignments On Variables
============================
Submission Guidelines
Write code for all questions.
Execute each program in VS Code or Node.js.
Write the expected output before executing the program.
Explain the reason behind every output.
Submit your assignment with JavaScript code and explanations.

Part 1: Predict the Output
For each program:
- Predict the output.
- Identify whether an error occurs.
- Explain the reason for the output.

Q1.
var a = 10;
var a = 20;
console.log(a);
// 20
// No Error occurs
// a variable is reassigned to value 20

Q2.
let a = 10;
a = 20;
console.log(a);
// 20
// No Error occurs
// a variable is reassigned to value 20 without using keyword let again.


Q3.
const a = 10;
a = 20;
console.log(a);
//Reassignment is not allowed
//TypeError: Assignment to constant variable.

Q4.
console.log(a);
var a = 100;
//Output is :Undefined
//we will get an undefined datatype because we are printing the value of a before assigning value to variable a.


Q5.
console.log(a);
let a = 100;

//ReferenceError: Cannot access 'a' before initialization
//Before initialization if we try to print he value of variable a it will throw an Reference error.


Q6.
var x = 10;
if (true) {
    var x = 20;
}
console.log(x);

//Output is:  20
//For var variable the x value is reassigned/redeclared from 10 to 20 
//block scope is not applicable for var

Q7.
let x = 10;

if (true) {
    let x = 20;
    console.log(x);
}
console.log(x);

//output is : 20 10
//Block scope is applicable to let variable.

Q8.
const user = {
    name: "Priyanka"
};

user.name = "Neha";
console.log(user.name);

//Output is Neha
//The scope here for const is Global+Block


Part 2: Understand Variable Scope

Q9. Identify the scope of each variable.
var a = 10;
let b = 20;
const c = 30;

function display() {
    var d = 40;
    let e = 50;
    const f = 60;
}
display();
Identify which variables are:

- Global scope variables.
//var a = 10;
//let b = 20;
//const c = 30;

- Function scope variables.
//var d = 40;
//let e = 50;
//const f = 60;

- Block scope variables.
//function display() {
    var d = 40;
    let e = 50;
    const f = 60;
}

Q10.
let a = 100;
function test() {
    let a = 200;
    console.log(a);
}
test();
console.log(a);
Explain variable shadowing.

//In this scenario, a is 100 which is outside of the function which means outer scope.
and the test function also have same variable name a with value 200 which is inside the function scope.
the variable a is shadowing here but not overriding. 
the output is : 200 100


Q11.
function demo() {
    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
    }

    console.log(a);
    console.log(b);
    console.log(c);
}
demo();
Identify which statements execute successfully and which produce errors.

// When we run the above code with function demo(), console.log(a) runs successfilly and the output is 0,
while console.log(b) throws an ReferenceError: b is not defined and 
stops execution before console.log(c)



Q12.
var x = 10;
function outer() {
    var y = 20;
    function inner() {
        var z = 30;
        console.log(x);
        console.log(y);
        console.log(z);
    }

    inner();
}

outer();
//Output is 10 20 30


Part 3: Find the Error

Q13.Identify and correct the error.

javascript
let a = 10;
let a = 20;

console.log(a);
//SyntaxError: Identifier 'a' has already been declared

Q14. Identify and correct the error.

javascript
const name;
name = "Priyanka";

console.log(name);
//The error is yntaxError: Missing initializer in const declaration.

const name = "Priyanka";
console.log(name);

Q15. Identify and correct the error.

javascript
{
    const age = 30;
}

console.log(age);
//The output is: ReferenceError: age is not defined
    const age = 30;
    console.log(age);

Q16.Identify and correct the error.
var x = 10;

function test() {
    let x = 20;
    var x = 30;
}

test();
//The Output is :S yntaxError: Identifier 'x' has already been declared
var x = 10;

function test() {
    let x = 20;
    console.log(x);
    if (true) {
    let x = 30;
    console.log(x);
    }
}
console.log(x);

test();
*/