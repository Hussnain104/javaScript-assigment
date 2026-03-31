


// String Manipulation 
let text = " heLLo woRLD from PROGRAMMING " ;
// Remove extra spaces 
console.log(text.trim());
// Convert it into proper sentence case  
console.log(text.replace("heLLo woRLD from PROGRAMMING", "Hello World from Programming"))
// uppercase
console.log(text.toUpperCase())
// lowercase
console.log(text.toLowerCase())


let text1 = "OpenAI ChatGPT";
// length
console.log(text1.length)
// first index 
console.log(text1.charAt(0))
console.log(text1.charAt(5))
// last index
console.log(text1.charAt(13))



// data science

let text3 = "data science"
// trim
console.log(text3.trim())
console.log(text3.replace("data science","Data science"))



// Variables
// swap   
let num1 = 15;
let num2 = 25;
console.log( + num1 + "" + num2);


 let name = "Ali"
 let age = 21;
 let printf = name + " is " + age + " years old";
 console.log(printf)  


// marks and percentage
 let  Math = 78, English = 85, Science = 90  ;
    let totalMarks = Math + English + Science;
    console.log("Total Marks: "+ totalMarks);
let percentage = (totalMarks /300) * 100;
console.log("Percentage: " + percentage);

// Area of length
let length = 10, width = 5 ;
let area = length * width;
console.log("Area: "+ area)

// perimeter of area
let length2 = 10, width2 = 5 ; 
let perimeter = 2 * (length2 + width2);
console.log("Perimeter: " + perimeter);




// Arethmetic Operaters
let a = 20, b = 6;
let addition = a+b;
console.log("Addition: " + addition);
let subtraction = a-b;
console.log("Subtraction: " + subtraction);
let multiplication = a*b;
console.log("Multiplication: " + multiplication);
let division = a/b;
console.log("Division: " + division);
let modulus = a%b;
console.log("Modulus: " + modulus);


// Average of sum numbers
let num3 = 45, num4 = 67, num5 = 89;
let average =(num3 + num4 + num5) / 3;
console.log("Average: "+ average)

// Area of circle
let radius = 7 ;
let areaOfCircle =2 * 3.14 * radius * radius;
console.log("Area of Circle: " + areaOfCircle)

// Area of triangle
let base = 10, height = 5;
let areaOfTriangle = 1/2 * base * height;
console.log("Area of Triangle: "+ areaOfTriangle)


// Logical operaters

// use AND operaters
let  age1 = 20, citizen = true;
 
if(age1 == 20 && citizen == true){
    console.log("Person is eligible to vote using logical operators")
}
else{
    console.log("Person is not eligible to vote using logical operators")
}


// use AND operaters
let num = 12;

if (num % 2 === 0 && num > 10) {
  console.log("This number is even and greater than 10: ");
} else {
  console.log("This number is not even");
}

// use AND operaters
let username = "admin", password = "1234" ;
if(username == "admin" &&  password == "1234"){
    console.log("Validate login")
}
else{
    console.log("Not validate login")
}

// NOT operaters
let isRaining = false;
console.log(!isRaining)  



// conditional statements

// use if-else-if
let numbr = -5;
if(numbr == 0){
    console.log("this is zero")
} 
else if(numbr == 5){
    console.log("this number is positive")
}
else if(numbr == -5){
    console.log("this is negative number")
}
else{
    console.log("invalidate number")
}



// use if-else-if
let  marks = 82 ;
if(marks >= 80){
    console.log("A+ Grade")
}
else if(marks >=60 || marks <=79){
    console.log("B Grade")
}
else if(marks >=50 || marks <=59){
    console.log("C Grade")
}
else if(marks < 50){
    console.log("Fail")
}
else{
    consele.log("invalidate marks")
}


// use switch
let day = 4;
switch(day = 4){
    case 0:
       console.log("Monday")
        break;
    case 1:
       console.log("Tuesday")
        break;
    case 2:
       console.log("Wednesday")
        break;
    case 3:
       console.log("Thrusday")
        break;
    case 4:
       console.log("Friday")
        break;
    case 5:
        console.log("Saturday")
        break;
    case 6:
      console.log("Sunday")
        break;
    
}


// use neasted-if
let  age2 = 25, salary = 50000 ;
if(age2 >= 18){
    if(salary >= 30000){
        console.log("salary is good")
    }
    else{
        console.log("salary is low")
    }
}
else{
    console.log("age is low")
}

// loops


// while loop
let numbers = 1;
let sum = 0;
while(numbers <= 50){
    sum = sum + numbers;
    numbers++;
}
console.log("sum of numbers 1 to 50: "+ sum)

// do while
let number = 10;
do{
    console.log("Printf numbers from 10 to 1", number)
    number--;
}
while(number >= 1)


// for-loop
    let numbers1 = 7;

for (let i = 1; i <= 10; i++) {
    console.log(numbers1 + " x " + i + " = " + (numbers1 * i));
}