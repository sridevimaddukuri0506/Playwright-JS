/*===========================================
Assignments On Operators
=============================
Guess the output?
---------------------
1.console.log(1 + "2" + 3);
Output is: 123

2.console.log(1 + 2 + "3");
Output is: 33

3.console.log("5" * true);
Output is: 5

4.console.log(10 > 5 > 1);
Output is: false

5.let a = 2;
    let b = a++ + ++a;
    console.log(a, b);
Output is: 4 6

6.let a = 3;
console.log(a++ + a++ + ++a);
Output is: 13

7.console.log(5 * 2 == "10");
Output is: True

8.
let x = 1;
let y = ++x + x++ + x;
console.log(x, y);
Output is: 3 7


9.console.log(10 > 5 && 20 < 30);
Output is: True

10.console.log(null || undefined || "Playwright");
Output is: Playwright
-----------------------------------------------------------------
JavaScript Practice: Type Coercion & Explicit Conversion
===========================================================

Problem 1 — UI Price and Quantity
A product page returns the following values as strings:
let price = "500";
let quantity = "3";
//Calculate the total price.
let total_price = (Number(price)*Number(quantity));
console.log("Total Price is :",total_price)
Expected Output:
1500

Problem 2 — UI Price + Tax
The UI returns:
let price = "1000";
let tax = "200";
//Calculate the final price.
let final_price = (Number(price)+Number(tax));
console.log("Final Price is:",final_price);
Expected Output:
1200

Problem 3 — Understand + Coercion
Consider:
let actual = "100";
let expected = 20;
//What will be the output of:
console.log(actual + expected);
Output is: 10020

Problem 4 — Understand - Coercion
Consider:
let actual = "100";
let expected = 20;
//What will be the output of:
console.log(actual - expected);
Output is : 80

Problem 5 — UI Value and Assertion
A UI displays:
100
The automation code receives it as:
let actualPrice = "100";
let expectedPrice = 100;
//Check the result of:
console.log(actualPrice == expectedPrice);
console.log(actualPrice === expectedPrice);
Output is: true
           false

Problem 6 — Fix the Assertion
The following automation code is failing:
let actualPrice = "500";
let expectedPrice = 500;
console.log(Number(actualPrice) === expectedPrice);

Modify the code so that the assertion gives:
true

Problem 7 — Environment Variable
An automation framework reads the timeout from an environment variable:
let timeout = "30000";
//Convert it into a number and print:
//The value
//Its data type
let value = Number(timeout);
console.log(value);
console.log(typeof value);


Expected Output:
30000
number

Problem 8 — Order ID
An API returns:
let orderId = 12345;
Convert the order ID into a string and create:
ORDER-12345

Output is:
let orderId = "ORDER"+"-"+12345;
console.log(orderId);

Problem 9 — Boolean API Value
An API returns:
let status = "true";
let value = true;
//Convert this value into an actual Boolean.
console.log(Boolean(status));
console.log(typeof value);

Expected Output:
true
boolean

Problem 10 — Input Field Value
A Playwright test retrieves a quantity from an input field:
let quantity = "5";
//The expected quantity is:
//let expectedQuantity = 5;

Output is:
let expectedQuantity = Number(quantity);
console.log("The expected quantity is:",expectedQuantity)


Problem 11 — Calculate Cart Total
An e-commerce application provides:
let price = "799";
let quantity = "2";
let discount = "100";
Calculate:
(price × quantity) - discount

Expected Output:
let total = console.log(Number(price*quantity)-Number(discount));
console.log("cart Total is:",total);
1498*/