// Task 3.1: Create a function calculator that takes two numbers and an operation (add, subtract, multiply, divide)
//  and returns the result. Use default parameters.

// Arrow function named 'calculator'
// num1 and num2 default to 0 if no value is passed
// operation defaults to "add" if not provided
const calculator = (num1 = 0, num2 = 0, operation = "add") => {

  // Check if both inputs are numbers
  // typeof ensures the datatype is "number"
  // If either input is NOT a number, return error message
  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return "Invalid input: Only numbers allowed";   // Early return stops execution
  }

  // If operation is "add", return sum
  if (operation === "add")
    return num1 + num2;   // Addition

  // If operation is "subtract", return difference
  if (operation === "subtract")
    return num1 - num2;   // Subtraction

  // If operation is "multiply", return product
  if (operation === "multiply")
    return num1 * num2;   // Multiplication

  // If operation is "divide"
  if (operation === "divide") {

    // Ternary operator:
    // If num2 is 0 → division not allowed
    // Otherwise → return division result
    return num2 === 0 ? "Cannot divide by zero" : num1 / num2;
  }

  // If operation does not match any valid case
  return "Invalid operation";   // Handles unknown operations
};

/* ============================================================================================================ */

// Task 3.2: Write an arrow function that takes unlimited numbers as arguments using rest parameters and returns their sum.

// Arrow function named 'sumAll'
// (...numbers) → Rest parameter collects all arguments into an array
const sumAll = (...numbers) =>

  // reduce() loops through the array and accumulates a result
  numbers.reduce(

    (acc, curr) =>                     // acc = accumulator, curr = current value

      // If current value is a number → add it
      // Otherwise → ignore it (return acc unchanged)
      typeof curr === "number" ? acc + curr : acc,

    0                                   // Initial value of accumulator
  );

//Alternate way
// Function using for...of loop
// const sumAll = (...numbers) => {

//     let total = 0;                    // Initialize total to 0

//     for (const num of numbers) {      // Loop through each value

//         if (typeof num === "number") {  // Check if value is number
//             total += num;                 // Add to total
//         }

//     }

//     return total;                     // Return final sum
// };

/* ============================================================================================================ */

// Task 3.3: Create an IIFE that declares private variables and returns an object with methods to access them.

// Creating a module using an IIFE (Immediately Invoked Function Expression)
const counterModule = (() => {

  let count = 0;
  // Private variable
  // Only accessible inside this function due to closure
  // Cannot be accessed directly from outside

  return {
    // Returning an object with methods
    // These methods form the public API of the module

    increment: () => ++count,
    // Arrow function
    // Prefix ++ increments count first, then returns updated value
    // Has access to 'count' because of closure

    decrement: () => --count,
    // Decreases count by 1
    // Returns updated value

    getCount: () => count
    // Returns current value without modifying it
  };

})();
// () at the end immediately executes the function
// So counterModule becomes the returned object

/* ============================================================================================================ */

// Task 3.4: Write a function that demonstrates the difference between function declaration and function expression hoisting.

// Task 3.4
// Function to demonstrate hoisting difference
function demonstrateHoisting() {

  console.log("Function Declaration");

  // Calling function BEFORE its definition
  // This works because function declarations are fully hoisted
  console.log(declaredFunction());   // ✅ Works

  // Function Declaration
  // Entire function (name + body) is hoisted to top
  function declaredFunction() {
    return "I am a function declaration";
  }



  console.log("\nFunction Expression (var)");

  try {
    // Trying to call before definition
    // Only variable 'expressedFunction' is hoisted (as undefined)
    // So this becomes: undefined()
    console.log(expressedFunction());   //  TypeError
  } catch (error) {
    console.log("Error:", error.message);
  }

  // Function Expression using var
  // Variable is hoisted as undefined
  var expressedFunction = function () {
    return "I am a function expression (var)";
  };



  console.log("\n Function Expression (let)");

  try {
    // With let, variable is hoisted BUT inside TDZ
    // So accessing before initialization causes ReferenceError
    console.log(letFunction());   //  ReferenceError
  } catch (error) {
    console.log("Error:", error.message);
  }

  // Function Expression using let
  // Not accessible before this line due to TDZ
  let letFunction = function () {
    return "I am a function expression (let)";
  };

}

// Execute demonstration
demonstrateHoisting();

// OUTPUT:
// Function Declaration
// I am a function declaration

// Function Expression (var)
// Error: expressedFunction is not a function

// Function Expression (let)
// Error: Cannot access 'letFunction' before initialization


