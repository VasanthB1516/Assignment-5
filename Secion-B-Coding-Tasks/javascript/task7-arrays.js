// Task 7.1: Given an array of numbers [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]:
// Use map() to create a new array with each number squared
// Use filter() to get only even numbers
// Use reduce() to find the sum of all numbers
// Chain map(), filter(), and reduce() to get the sum of squares of even numbers

// Square Each Number using map()
// map() transforms each element and returns a new array
const squaredNumbers = numbers.map((num) => {
    return num * num;  // Return square of each number
});

console.log("Squared Numbers:", squaredNumbers);
// Expected: [1,4,9,16,25,36,49,64,81,100]

// Get Even Numbers using filter()
// filter() keeps elements that satisfy condition
const evenNumbers = numbers.filter((num) => {
    return num % 2 === 0;  // Keep only even numbers
});

console.log("Even Numbers:", evenNumbers);
// Expected: [2,4,6,8,10]

// Sum of All Numbers using reduce()
// reduce() accumulates array into single value
const totalSum = numbers.reduce((accumulator, current) => {
    return accumulator + current;  // Add current number
}, 0);  // Initial accumulator value

console.log("Total Sum:", totalSum);
// Expected: 55

// Chain map + filter + reduce
// Get sum of squares of even numbers
const sumOfSquaresOfEven = numbers
    .filter((num) => num % 2 === 0)   // Step 1: Keep even numbers
    .map((num) => num * num)          // Step 2: Square them
    .reduce((acc, curr) => acc + curr, 0);  // Step 3: Sum them

console.log("Sum of Squares of Even:", sumOfSquaresOfEven);
// Expected: 220


// Edge Case Testing
const emptyArray = [];

// Edge Case 1: Empty array
console.log("Empty map:", emptyArray.map(n => n * n));     // []
console.log("Empty filter:", emptyArray.filter(n => n));  // []
console.log("Empty reduce:", emptyArray.reduce((a, b) => a + b, 0)); // 0

// Edge Case 2: Negative numbers
const negativeNumbers = [-1, -2, -3];
console.log("Negative squares:", negativeNumbers.map(n => n * n));
// Expected: [1,4,9]

/* ============================================================================================================ */

// Task 7.2: Given an array of objects:
// const users = [
// { name: "John", age: 25, salary: 50000 },
// { name: "Jane", age: 30, salary: 60000 },
// { name: "Bob", age: 35, salary: 55000 },
// { name: "Alice", age: 28, salary: 65000 }
// ];
// Use map() to create an array of just names
// Use filter() to get users with age > 28
// Use reduce() to calculate total salary
// Use reduce() to group users by age

const users = [
    { name: "John", age: 25, salary: 50000 },
    { name: "Jane", age: 30, salary: 60000 },
    { name: "Bob", age: 35, salary: 55000 },
    { name: "Alice", age: 28, salary: 65000 }
];

// Get Only Names
const names = users.map((user) => {
    return user.name;  // Extract name
});

console.log("Names:", names);
// Expected: ["John","Jane","Bob","Alice"]

// Users with Age > 28
const usersAbove28 = users.filter((user) => {
    return user.age > 28;  // Condition
});

console.log("Users Age > 28:", usersAbove28);

//  Total Salary
const totalSalary = users.reduce((acc, user) => {
    return acc + user.salary;  // Add salary
}, 0);

console.log("Total Salary:", totalSalary);
// Expected: 230000


// Group Users by Age
const groupedByAge = users.reduce((acc, user) => {

    const age = user.age;  // Extract age

    if (!acc[age]) {       // If age key doesn't exist
        acc[age] = [];       // Create new array
    }

    acc[age].push(user);   // Add user to correct group

    return acc;            // Return accumulator

}, {});

console.log("Grouped By Age:", groupedByAge);

// Edge Case Testing
// Edge Case 1: Empty users array
const emptyUsers = [];

console.log("Empty Names:", emptyUsers.map(u => u.name));  // []
console.log("Empty Salary:", emptyUsers.reduce((a, u) => a + u.salary, 0)); // 0

// Edge Case 2: Single user
const singleUser = [{ name: "Sam", age: 40, salary: 100000 }];

console.log("Single Name:", singleUser.map(u => u.name)); // ["Sam"]
console.log("Single Salary:", singleUser.reduce((a, u) => a + u.salary, 0)); // 100000


/* ============================================================================================================ */
// Task 7.3: Write polyfills for map(), filter(), and reduce() methods.

// Polyfill for map()
// Check if myMap doesn't already exist (safe practice)
if (!Array.prototype.myMap) {

    Array.prototype.myMap = function (callback, thisArg) {

        // Throw error if callback is not a function
        if (typeof callback !== "function") {
            throw new TypeError("Callback must be a function");
        }

        const result = [];                // New array to store results

        for (let i = 0; i < this.length; i++) {

            if (i in this) {                // Handle sparse arrays

                // Call callback with:
                // value, index, original array
                result[i] = callback.call(
                    thisArg,
                    this[i],
                    i,
                    this
                );
            }
        }

        return result;                    // Return transformed array
    };
}

// Polyfill for filter()
if (!Array.prototype.myFilter) {

    Array.prototype.myFilter = function (callback, thisArg) {

        if (typeof callback !== "function") {
            throw new TypeError("Callback must be a function");
        }

        const result = [];        // Array to store filtered values
        let index = 0;            // Manual index for result array

        for (let i = 0; i < this.length; i++) {

            if (i in this) {        // Handle sparse arrays

                const shouldInclude = callback.call(
                    thisArg,
                    this[i],
                    i,
                    this
                );

                if (shouldInclude) {
                    result[index] = this[i];   // Add element manually
                    index++;
                }
            }
        }

        return result;           // Return filtered array
    };
}

// Polyfill for reduce()
if (!Array.prototype.myReduce) {

    Array.prototype.myReduce = function (callback, initialValue) {

        if (typeof callback !== "function") {
            throw new TypeError("Callback must be a function");
        }

        let accumulator;
        let startIndex = 0;

        // If initialValue provided
        if (initialValue !== undefined) {
            accumulator = initialValue;
        } else {

            // If array empty and no initialValue → error
            if (this.length === 0) {
                throw new TypeError("Reduce of empty array with no initial value");
            }

            accumulator = this[0];  // Use first element
            startIndex = 1;         // Start loop from second element
        }

        for (let i = startIndex; i < this.length; i++) {

            if (i in this) {        // Handle sparse arrays

                accumulator = callback(
                    accumulator,
                    this[i],
                    i,
                    this
                );
            }
        }

        return accumulator;       // Return final accumulated value
    };
}

//TEST CASES
const numbers = [1, 2, 3, 4, 5];

console.log("---- myMap Test ----");
const squared = numbers.myMap((num) => num * num);
console.log(squared);
// Expected: [1,4,9,16,25]


console.log("\n---- myFilter Test ----");
const evens = numbers.myFilter((num) => num % 2 === 0);
console.log(evens);
// Expected: [2,4]


console.log("\n---- myReduce Test ----");
const sum = numbers.myReduce((acc, curr) => acc + curr, 0);
console.log(sum);
// Expected: 15

/* ============================================================================================================ */

// Task 7.4: Given an array of students with marks, add 20 grace marks to students who scored less than 60, 
// then filter students with marks > 60, and finally calculate the total marks using method chaining.

// Original students array
const students = [
    { name: "A", marks: 50 },
    { name: "B", marks: 70 },
    { name: "C", marks: 40 }
];

// Method chaining: map → filter → reduce
const finalTotal = students

    // Step 1: Add 20 grace marks to students scoring less than 60
    .map((student) => {
        return {
            ...student,   // Spread operator to maintain immutability
            marks: student.marks < 60
                ? student.marks + 20   // Add grace if marks < 60
                : student.marks        // Otherwise keep original marks
        };
    })

    // Step 2: Filter students who have marks strictly greater than 60
    .filter((student) => student.marks > 60)

    // Step 3: Add all remaining students' marks using reduce
    .reduce((acc, student) => {
        return acc + student.marks;  // Add current marks to accumulator
    }, 0);  // Initial accumulator value = 0


// Output result
console.log("Final Total Marks:", finalTotal);

/*
Calculation:
A → 50 + 20 = 70
B → 70
C → 40 + 20 = 60 (filtered out because not > 60)

Final Total = 70 + 70 = 140
*/


//  Edge Case Testing
// 1.Empty Array
const emptyStudents = [];

const result1 = emptyStudents
    .map(s => ({ ...s }))
    .filter(s => s.marks > 60)
    .reduce((acc, s) => acc + s.marks, 0);

console.log("Empty Array Result:", result1);
// Expected Output: 0

// 2. All Students Below 60 (Even After Grace)
const lowMarks = [
    { name: "X", marks: 20 },
    { name: "Y", marks: 30 }
];

const result2 = lowMarks
    .map(s => ({
        ...s,
        marks: s.marks < 60 ? s.marks + 20 : s.marks
    }))
    .filter(s => s.marks > 60)
    .reduce((acc, s) => acc + s.marks, 0);

console.log("All Below 60 Result:", result2);
// Expected Output: 0

// 3.All Students Above 60
const highMarks = [
    { name: "P", marks: 80 },
    { name: "Q", marks: 90 }
];

const result3 = highMarks
    .map(s => ({
        ...s,
        marks: s.marks < 60 ? s.marks + 20 : s.marks
    }))
    .filter(s => s.marks > 60)
    .reduce((acc, s) => acc + s.marks, 0);

console.log("All Above 60 Result:", result3);
// Expected Output: 170

// 4.Student Exactly 60 After Grace
const borderline = [
    { name: "Z", marks: 40 }  // 40 + 20 = 60
];

const result4 = borderline
    .map(s => ({
        ...s,
        marks: s.marks < 60 ? s.marks + 20 : s.marks
    }))
    .filter(s => s.marks > 60)
    .reduce((acc, s) => acc + s.marks, 0);

console.log("Exactly 60 Case:", result4);
// Expected Output: 0 (because condition is > 60, not >= 60)

