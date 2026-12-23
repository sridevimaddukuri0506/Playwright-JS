// Sum of digits of a number
let num=123,rem,sum=0;
while (num>0)
{
    rem=num%10;
    num=Math.floor(num/10);
    sum=sum+rem;
}
console.log(sum);

// Print reverse of a number
let value=321,reminder,rev=0;
while(value>0)
{
    reminder=value%10;
    value=Math.floor(value/10);
    rev=rev*10+reminder;
}
console.log(rev);

//Given number is Palindrome or not
let num1=3456543,rem1,pal=0,original=num1;
while(num1>0)
{
    rem1 = num1%10;
    num1 = Math.floor(num1/10);
    pal = pal*10+rem1;
}
if (pal===original)
{
    console.log("number is Palindrome!" )
}
else
{
    console.log("number is not Palindrome!" )
}

//Given number is Amstrong or not
let num2=1593,rem2,num3=0,original2=num2;
while(num2>0)
{
    rem2 = num2%10;
    num2 = Math.floor(num2/10);
    num3 = num3+rem2*rem2*rem2
}
if (num3===original2)
{
    console.log("number is Amstrong!" )
}
else
{
    console.log("number is not Amstrong!" )
}
