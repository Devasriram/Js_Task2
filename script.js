//Section 1: Printing & User Interaction

console.log("Devasriram, FullStack Developer");
alert("Welcome to JavaScript Session");
confirm("Do you like coding");
let favFood= prompt("favorite food");
console.log(favFood);
document.writeln("Good Evening Team");

//Section 2: Console Methods

console.log(6018);
console.warn("This is a warning");
console.error("Something went wrong!");
console.clear();

//Section 3: Data Types

let myName="Devasriram";

console.log(typeof(myName));

const age=34;
console.log(typeof(age));

let isAvailable=true;
console.log(isAvailable);

let z;
console.log(z);

//Section 4: Arrays

let fruit =["apple", "banana", "Cherry", "Dragon Fruit", "Elephant Apple"];

console.log(fruit);

console.log(fruit[0]);
console.log(fruit[fruit.length-1]);

fruit.push("Grapes");

console.log(fruit);

fruit.pop();

console.log(fruit.length);

//Section 5: Objects

let student ={

    name:"Deva",
    age:33,
    course:"JavaScript",
    fruits :["apple", "banana", "Cherry", "Dragon Fruit", "Elephant Apple"]
}

console.log(student.name);

student.college="Anna University";
console.log(student.college);


console.log(student.fruits[1]);

student.age=34;

console.log(student.age);


//Section 6: Operators

console.log(2+3);
console.log(3-1);
console.log(3*2);
console.log(39/2);

console.log(39%2);

console.log(3**2);

//Section 7: Increment & Decrement

let num=10;

 //Difference between num++ and ++num
console.log(num++);
console.log(++num);

let y=11;

console.log(y);

y--;
console.log(y);

//Predict output before running (important logic task 👇)

let a = 5; //7
let b = a++;//5
let c = ++a;//7

console.log(a);
console.log(b);
console.log(c);


//Section 8: Real-Time Logic Tasks


let yourAge = prompt("Enter your age:");
if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}



//Ask user name and greet

let yourName = prompt("Enter Your Name");

console.log("Hello "+yourName);





//Store marks in array and print highest value.

let marks =[35, 48, 98, 65, 79];


marks.sort((a, b) => b - a);

console.log(marks[0]);

let fruits = {
    tropical: ["Mango", "Banana", "Pineapple"],
    berries: ["Strawberry", "Blueberry", "Blackberry"],
    citrus: ["Orange", "Lemon", "Lime"]
};

console.log(fruits.tropical);
console.log(fruits.berries[0]);
console.log(fruits.citrus[1]);

let fruit1 = prompt("Enter first favorite fruit:");
let fruit2 = prompt("Enter second favorite fruit:");
let fruit3 = prompt("Enter third favorite fruit:");

let yourFruits = [fruit1, fruit2, fruit3];

// Print them
console.log("Favorite Fruits:", yourFruits);






