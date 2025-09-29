// let name="Kashif,";
// let age=23;
// let profession="Student Of Computer Sciece,";
// let address="Peshawar.";
// document.writeln("My Name is "+name+"I am "+age+" Old,"+profession+" From " + address , "</br>") ;



// Q1: What are variables in JavaScript?
// const id=1
// var Name="Shahzad";
// let Age=25
// alert(id + " "+ Name + " "+age);

//Q2: What are the rules for naming variables?
//  let 1name="my Name" // incorrect 
// let first-name="my name" // incorrect
// let name$="khan"; // correct
// let first_name="Khan"  // correct
// document.writeln(first_name);


//Q3: What are the different data types in JavaScript?

//  primitive

// let number = 5 // number

// let str = "Shahzad" // String

// let bool= true  // boolean

// non primitive

//object
// let obj={
//     "id": 10,
//     "name": "Clementina DuBuque",
//     "username": "Moriah.Stanton",
//     "email": "Rey.Padberg@karina.biz",
// }

// Array
// let arr=[1,2,3,4,5]

// function
// function name(){
//     document.writeln("Shahzad")
// }
// name()

//Q4 What is the difference between == and ===?

// console.log(2 == "2") //Check only value 
// console.log(2 === "2") // also check data type 
// console.log(2 === 2)


//Q5 Convert "10" to a number using JavaScript.

// let num = "10"
// let convertnum = Number(num);
// console.log(convertnum);
// console.log(typeof convertnum)

//Q6 What will be the output of 5 + "5"?

// console.log(5 + "5") // 55

//Q7 What is the result of true && false?

// console.log(true && false)  // False

//Q8 What is the difference between null and undefined?
// let str=null //use in future
// let  num //not asign value
// console.log(str)
// console.log(num)

//Q9 What is the difference between alert, prompt and confirm?


// alert("Hello JavaScript World") //pop window on web page

// let name= prompt("enter your name ") //take inputs from the user in pop window

// confirm("Are you JavaScript Student") pop  window with ok and cencel Button

//Q10 Write a JavaScript script(JS code) to swap two numbers.

// let num1 = 5;
// let num2 = 8;
// document.writeln("Before Num 1: "+num1 +" and num 2:  " + num2 );

// let swap_num = num2;
// num2=num1;
// console.log(swap_num);
// console.log(num1);
// document.writeln("<br>");
// document.writeln("After Num 1: "+ +swap_num +" and num 2:  " + num1);


// JavaScript tasks

// Task 1: Variable Declaration & Usage Declare three
//  variables: name, age, and isStudent.
//  Assign values and print them in the console

// let name="Shahzad Khan";
// let age=25;
// let isStudent=false;
// console.log(`Name ${name} age ${age} student ${isStudent}`);
// document.writeln(`Name ${name} age ${age} student ${isStudent}`);


//Task 2: Type Conversion 
// Convert "100" (string) to a number and "true" to a boolean.
// Print the results in the console.

// let str1 = "100"
// let converted_str1 =Number(str1)
// console.log(converted_str1)
// console.log(typeof converted_str1)

// let str2 = "true"
// let  converted_str2=Boolean(str2)
// console.log(converted_str2)
// console.log(typeof converted_str2)

//Task 3: Arithmetic Operations
//Take two numbers as input from the user using prompt().
//Perform addition, subtraction, multiplication,
// and division using function.
//Show the results using alert().

// let num1= +prompt("Enter 1st Number");
// let num2= +prompt("Enter 2nd Number");

// //addition
// add(num1,num2)
// function add(n1,n2){
//     alert("Addition: " + (n1+n2))
// }

// //subtraction
// sub(num1,num2)
// function sub(n1,n2){
//     alert("subtraction: " + (n1-n2))
// }

// // mutiplication
// multiply(num1,num2)
// function multiply(n1,n2){
//     alert("mutiplication: " + (n1*n2))
// }

// // Division
// divide(num1,num2)
// function divide(n1,n2){
//     alert("Division1: " + (n1/n2))
//}

//Task 4: Null vs Undefined
//Declare a variable with null and another with undefined.
//Print both and explain their differences in a comment.

// let a = null;  //intentionally empty value
// let b = undefined; // no value assigned yet
// console.log(a)
// console.log(b)

//Task 5: Logical Operators
//Take two boolean values (true or false) from the user.
//Perform AND, OR, and NOT operations and show the results.

// let value_1= prompt("Give 1st value (true/false)");
// let value_2= prompt("Give 2nd value (true/false)")
// console.log("AND ",value_1 && value_1 );
// console.log("OR ", value_1 || value_1);
// console.log("NOT value 1 ",!value_1);
// console.log("NOT value 2 ",!value_2);

//Check the Student is Fail or Pass

// let userInput= +prompt("Enter Your marks")


// if(userInput>=50){
//     alert(`Marks ${userInput}: Congratulation You are Passed`)
// }else{
//     alert(`Marks ${userInput}: Better Luck Next Time`)
// }

// userInput>=50 ? alert(`Marks ${userInput}: Congratulation you are passed,  `):alert(`Marks ${userInput}: Better Luck next time`)


// let userInput= +prompt("Enter Your marks")
// if(!isNaN(userInput)){
//     console.log("Enter a valid number")
// }else if(userInput >= 90 && userInput <= 100){
//     console.log("Grade:A")
// }else if(userInput>=80 && userInput<90){
//     console.log("Grade:B")
// }else if(userInput>=70 && userInput<80){
//     console.log("Grade:C")
// }else if(userInput>=60 && userInput<70){
//     console.log("Grade:D")
// }else if(userInput>=50 && userInput<60){
//     console.log("passed")
// }else{
//     console.log("you are fail")
// }


// let userInput = +prompt("Enter Your marks");

// // 
// if (!isNaN(userInput) && userInput >= 1 && userInput <= 100) {
    
    
//     if (userInput >= 50) {
//         document.writeln(" Congratulation You are Passed <br>");
//     } else {
//         document.writeln("Better Luck Next Time <br>");
//     }

// } else {
//     document.writeln(" Invalid value! Please enter number between 1 to 100.");
// }

// isNaN(userInput) && userInput >= 1 && userInput <= 100 
// ? userInput >= 50 
// ? document.writeln("Congratulation You are Passed ")
// : document.writeln(" Better Luck Next Time ") 
// : document.writeln(" Invalid value! Please enter number between 1 to 100. ")


// // For Loop
// let num=+prompt("enter number for table")
// for(let i=0; i<=10; i++){
//     let result= num * i
//     console.log(` ${num} x ${i} = ${result}`)
    
// }

// let i=0
// while(i<=5){
//     console.log(`${i} hello world!`)
//     i++
//}

//do - while

// let i=0
// do{
//  console.log("Hello World!")
//  i++
// }while(i<5);

// Number Guessing Game

let randomNumber = Math.round(Math.random()*10)
let guess 
while(randomNumber !== guess){
    guess=Number(+prompt("Enter a number"))
    if(guess > randomNumber){
        console.log("To High ")
    }else if(guess < randomNumber){
        console.log("To Low")

    }else{
        console.log("congratulation! you gusse is correct")
    }
}

// console.log(Math.round(7.4))