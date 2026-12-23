//Pre Increement
let x=100;
console.log(x);
console.log(++x);

let y=100;
console.log(y);
console.log(y++);

let i=89;
let j=i++;
console.log(i);
console.log(j);

let c=47;
let d=c++;
console.log(c);
console.log(d);

let p=648;
let q=++p;
console.log(p);
console.log(q);

let a=70;
let b=a--;
console.log(a);
console.log(b);

let e=120;
let f=--e;
console.log(e);
console.log(f);

let k=20;
let n=--k + k++
console.log(k);
console.log(n);


//ShorthandOperators
let d1=10;
console.log(d1)
d1+=30;//d1=d1+30
console.log(d1)

let r1=70;
console.log(r1)
r1*=10;//r1=r1*10
console.log(r1)

let h1=60;
console.log(h1);
h1/=10;
console.log(h1);

//Relational Operators: < > <= >= !=
//two equality operators 
//1.Loose Equality (==)
//2.Strict Operator (===)
//test data h1=6 r1=700 d1=40 n1=10

console.log("100" == 100) //false

console.log("100" === 100) //true

console.log(undefined == null);

//Logical Operators: And (&&), OR (||), Not(!)

//Ternary Operator: 
// condition?true:false


let age = 20;

(age>=21)?console.log("Adult"):console.log("Minor")
                   // (or)
if (age>=20)
{
    console.log("Adult")
}
else 
{
    console.log("Minor")
}