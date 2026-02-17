// Task 8.1: Destructure the following array and object:
// const arr = [10, 20, 30, 40, 50];
// const person = {
// firstName: "John",
// lastName: "Doe",
// age: 30,
// address: {
// city: "Bangalore",
// state: "Karnataka"
// }
// };
// . Extract first two elements from array and rest in another array
// . Extract firstName, age, and city from person object
// . Rename firstName to fName during destructuring

/*  ORIGINAL DATA  */

const arr = [10, 20, 30, 40, 50];

const person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    address: {
        city: "Bangalore",
        state: "Karnataka"
    }
};


/*  ARRAY DESTRUCTURING  */

// Extract first two elements and rest into another array
const [first, second, ...rest] = arr;

console.log("First:", first);     // 10
console.log("Second:", second);   // 20
console.log("Rest:", rest);       // [30, 40, 50]


/*  OBJECT DESTRUCTURING  */

// Extract firstName (renamed to fName), age, and city (nested destructuring)

const {
    firstName: fName,        // Rename firstName → fName
    age,                     // Extract age normally
    address: { city }        // Nested destructuring to extract city
} = person;

console.log("First Name (renamed):", fName);  // John
console.log("Age:", age);                     // 30
console.log("City:", city);                   // Bangalore

// Edge Case Testing
// 1. Array with fewer elements
const smallArr = [5];

const [u,v , ...remaining] = smallArr;

console.log(u);         // 5
console.log(v);         // undefined
console.log(remaining); // []

// 2.Object missing nested property
const incompletePerson = {
    firstName: "Sam",
    age: 25
};

const {
    firstName: newFName,
    age: newAge,
    address: { city: newCity } = {}   // Provide default empty object
} = incompletePerson;

console.log(newFName);  // Sam
console.log(newAge);    // 25
console.log(newCity);   // undefined

/* ============================================================================================================ */

// Task 8.2: Write a function that accepts an object parameter and uses destructuring in the function parameters itself.

/*  FUNCTION DEFINITION  */

// Function accepts an object and destructures it directly in parameters
const getUserInfo = ({ name, age, city }) => {
    // Using destructured variables directly
    return `Name: ${name}, Age: ${age}, City: ${city}`;
};


/*  TEST CASE  */

const user = {
    name: "Vasi",
    age: 24,
    city: "Bangalore"
};

console.log(getUserInfo(user));
// Expected: Name: Vasi, Age: 24, City: Bangalore


// Edge Case Testing
// 1. Missing nested object
const person2 = {
    firstName: "Sam",
    age: 25
};

console.log(displayPerson(person2));
// Expected: Name: Sam, Age: 25, City: Not Provided

// 2.Missing properties
const person3 = {};

console.log(displayPerson(person3));
// Expected: Name: Unknown, Age: 0, City: Not Provided

// 3.No argument passed
console.log(displayPerson());
// Expected: Name: Unknown, Age: 0, City: Not Provided

/* ============================================================================================================ */

// Task 8.3: Swap two variables using array destructuring.

/* ORIGINAL VARIABLES */

let a = 10;
let b = 20;

console.log("Before Swap:");
console.log("a =", a);   // 10
console.log("b =", b);   // 20


/* SWAPPING */

// Swap values using array destructuring
[a, b] = [b, a];

console.log("After Swap:");
console.log("a =", a);   // 20
console.log("b =", b);   // 10

//  Edge Case Testing
// 1. Swap Same Values
let x = 5;
let y = 5;

[x, y] = [y, x];

console.log(x, y);   // 5 5
// Works perfectly

// 2. Swap Different Data Types
let num = 100;
let str = "JavaScript";

[num, str] = [str, num];

console.log(num);  // "JavaScript"
console.log(str);  // 100
// Works fine — JS is dynamically typed

// 3. Swap Undefined / Null
let m;
let n = null;

[m, n] = [n, m];

console.log(m);  // null
console.log(n);  // undefined
// Still valid swap
/* ============================================================================================================ */

