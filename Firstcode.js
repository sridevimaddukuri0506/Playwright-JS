/*
    Datatype Assignments
===============================

1. Identify the datatype
Create variables for the following values and identify their datatype:
- 25
- "JavaScript"
- true
- undefined
- null
- 123.45
- 12345678901234567890n
- Symbol("id")
Task: Print both the value and its datatype.
*/

console.log("--------------1-----------")
//Number DataType:
let num=25;
console.log(num);
console.log(typeof num);

//String DataType:
let name="JavaScript";
console.log(name);
console.log(typeof name);

//Boolean DataType:
let isActive=true;
console.log("All Students are Active: "+isActive);
console.log(typeof isActive);

//Undefined DataType:
let subject1;
console.log("Marks1 Subject is not defined: "+subject1);
console.log(typeof subject1);

//Null DataType:
let userLocation=null;
console.log("User Location is: "+userLocation);
console.log(typeof userLocation);

//Number DataType second example with decimals:
let num1=123.45;
console.log("Number1 value is: "+num1);
console.log(typeof num1);

//BigInt dataType
let num2=12345678901234567890n;
console.log("Number2 value is: ",num2);
console.log(typeof num2);

//Symbol DataType:
let id=Symbol("id");
let user = {
    id:100
};
console.log(user.id);
console.log(typeof id);

/*
2. Create Variables of Different Datatypes
Create one variable for each of the following datatypes:
- String
- Number
- Boolean
- Undefined
- Null
- BigInt
- Symbol
- Object
Print all variables
*/

console.log("--------------2-----------")
//String DataType
let caption="PlayWright";
console.log("Heading is:  "+caption);

//Number datatype
let num3=90;
console.log("Number is:",num3);

//Boolean datatype
let isPresent=true;
console.log("All Students are Present: "+isPresent);

//Undefined Datatype
let subject2;
console.log("Subject2 is not defined: "+subject2);

//Null Datatype
let location=null;
console.log("User Address is: "+location);

//Bigint datatype
let num4=1234512345123451234n;
console.log("num4 is: ",num4);

//Symbol datatype
let id1=Symbol("id");
let user1 = {
    id:100
};
console.log(user1.id);

//Object datatype
let student={};
console.log(student);

/*
3. Predict the Output
Without running the code, predict the output:
*/
console.log("--------------3-----------")
console.log(typeof 100); 
//Number
console.log(typeof "100");
//String
console.log(typeof true);
//Boolean
console.log(typeof undefined);
//undefined
console.log(typeof null);
//null
console.log(typeof 100n);
//bigInt

/*
4. Student Information
Create variables to store:
- Student name
- Student age
- Student percentage
- Whether the student has completed the course
- Student's grade
Use appropriate JavaScript datatypes.
*/
console.log("--------------4-----------")
let student1={
    sname:"Pink",
    age:25,
    percentage:85,
    iscompleted:true,
    sgrade:10
}
console.log(student1.sname);
console.log(student1.age);
console.log(student1.percentage);
console.log("Whether Student has completed Course:",student1.iscompleted);
console.log(student1.sgrade);

//5.Create two variables:
console.log("--------------5-----------")
let userName;
let userEmail = null;
console.log(userName);
console.log(typeof userName);
console.log(userEmail);
console.log(typeof userEmail);

/*1. What is the difference between undefined and null?
Undefined means no value has been assigned and 
Null means intentionally absence of value.

2. What does typeof userName return?
typeof userName returns undefined.

3. What does typeof userEmail return?
typeof userEmail returns Null.

4. Why is typeof null considered unusual in JavaScript?
Because it returns Object and null itself is a primitive value.
*/