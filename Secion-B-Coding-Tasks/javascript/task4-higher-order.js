// Task 4.1: Create a higher-order function repeat(n, action) that takes a number and a callback function,
//  and executes the callback n times[web:48].

// Arrow function named 'repeat'
// n → number of times to repeat
// action → callback function to execute on each iteration
// Arrow function named 'repeat'
// n → number of times the action should run
// action → callback function to execute each time
const repeat = (n, action) => {

  // Validate that 'action' is a function
  if (typeof action !== "function")
    return "Callback required";

  // Validate that 'n' is a non-negative integer
  if (!Number.isInteger(n) || n < 0)
    return "Invalid repetition count";

  // Standard for loop from 0 to n-1
  for (let i = 0; i < n; i++) {

    // Execute callback and pass current index
    action(i);
  }
};


/* TEST CASES */

console.log(" Valid Case ");

repeat(3, (index) => {
  console.log("Iteration:", index);
});
// Expected Output:
// Iteration: 0
// Iteration: 1
// Iteration: 2


console.log("\nZero Case");

repeat(0, (index) => {
  console.log("Should not run");
});
// Expected: No output


console.log("\n Invalid Callback ");

console.log(repeat(3, "notAFunction"));
// Expected: Callback required


console.log("\n Negative Number ");

console.log(repeat(-2, () => { }));
// Expected: Invalid repetition count


console.log("\n Decimal Number ");

console.log(repeat(2.5, () => { }));
// Expected: Invalid repetition count

/* ============================================================================================================ */

// Task 4.2: Create a higher-order function filterArray(arr, condition)
//  where condition is a callback function that returns true/false.

// Higher-order function named 'filterArray'
// arr → input array
// condition → callback function that returns true or false
const filterArray = (arr, condition) => {

  // Validate that arr is actually an array
  if (!Array.isArray(arr))
    return "First argument must be an array";

  // Validate that condition is a function
  if (typeof condition !== "function")
    return "Condition must be a function";

  const result = [];   // Create empty array to store filtered values

  // Loop through each element of the array
  for (let i = 0; i < arr.length; i++) {

    const element = arr[i];   // Get current element

    // Call the condition callback
    // If it returns true → push element into result
    if (condition(element, i, arr)) {
      result.push(element);
    }
  }

  return result;   // Return the filtered array
};



/* TEST CASES */

console.log(" Filter Even Numbers ");

const numbers = [1, 2, 3, 4, 5, 6];

const evens = filterArray(numbers, (num) => num % 2 === 0);

console.log(evens);
// Expected: [2, 4, 6]



console.log("\n Filter Strings Longer Than 3 Characters ");

const words = ["hi", "hello", "sun", "javascript"];

const longWords = filterArray(words, (word) => word.length > 3);

console.log(longWords);
// Expected: ["hello", "javascript"]



console.log("\n Invalid Array ");

console.log(filterArray("notArray", () => true));
// Expected: First argument must be an array



console.log("\n Invalid Condition ");

console.log(filterArray([1, 2, 3], "notFunction"));
// Expected: Condition must be a function



console.log("\n Empty Array ");

console.log(filterArray([], (x) => x > 0));
// Expected: []
/* ============================================================================================================ */

// Task 4.3: Create a function multiplyBy(factor) that returns another function which multiplies its argument by the factor (function returning function).

// Function named 'multiplyBy'
// factor → the number we want to multiply by
// This function RETURNS another function
const multiplyBy = (factor) => {

  // Validate that factor is a valid number
  if (typeof factor !== "number" || !Number.isFinite(factor))
    return "Factor must be a valid number";

  // Return inner function
  // This inner function remembers 'factor' because of closure
  return (value) => {

    // Validate input value
    if (typeof value !== "number" || !Number.isFinite(value))
      return "Value must be a valid number";

    // Multiply value by factor
    return value * factor;
  };
};



/* TEST CASES */

console.log(" Valid Case ");

const double = multiplyBy(2);     // Creates function that multiplies by 2
const triple = multiplyBy(3);     // Creates function that multiplies by 3

console.log(double(5));           // Expected: 10
console.log(triple(4));           // Expected: 12



console.log("\n Decimal Factor ");

const multiplyByHalf = multiplyBy(0.5);

console.log(multiplyByHalf(10));  // Expected: 5



console.log("\n Invalid Factor ");

console.log(multiplyBy("a"));     // Expected: Factor must be a valid number



console.log("\n Invalid Value ");

const timesFour = multiplyBy(4);

console.log(timesFour("x"));      // Expected: Value must be a valid number



console.log("\n Edge Case: Zero Factor ");

const zeroMultiplier = multiplyBy(0);

console.log(zeroMultiplier(100)); // Expected: 0
/* ============================================================================================================ */

// Task 4.4: Create a higher-order function operate(a, b, operation) 
// where operation is a callback that performs different math operations.

// Higher-order function named 'operate'
// a, b → numbers to operate on
// operation → callback function that defines what to do with a and b
const operate = (a, b, operation) => {

  // Validate that both a and b are valid finite numbers
  if (typeof a !== "number" || typeof b !== "number" ||
    !Number.isFinite(a) || !Number.isFinite(b)) {
    return "Inputs must be valid numbers";
  }

  // Validate that operation is a function
  if (typeof operation !== "function") {
    return "Operation must be a function";
  }

  // Execute callback and return result
  return operation(a, b);
};



/* TEST CASES */

console.log(" Addition ");

const add = (x, y) => x + y;  // Callback for addition
console.log(operate(10, 5, add));
// Expected: 15



console.log("\n Subtraction ");

console.log(operate(10, 5, (x, y) => x - y));
// Expected: 5



console.log("\n Multiplication ");

console.log(operate(10, 5, (x, y) => x * y));
// Expected: 50



console.log("\n Division ");

const divide = (x, y) => {
  if (y === 0) return "Cannot divide by zero";  // Handle edge case
  return x / y;
};

console.log(operate(10, 2, divide));
// Expected: 5

console.log(operate(10, 0, divide));
// Expected: Cannot divide by zero



console.log("\n Power Operation ");

console.log(operate(2, 3, (x, y) => x ** y));
// Expected: 8



console.log("\n Invalid Inputs ");

console.log(operate("a", 5, add));
// Expected: Inputs must be valid numbers

console.log(operate(10, 5, "notFunction"));
// Expected: Operation must be a function
/* ============================================================================================================ */

// Task 4.5: Implement a custom forEach function that takes an array and a callback function.

// Custom implementation of forEach
// arr → input array
// callback → function to execute for each element
const customForEach = (arr, callback) => {

  // Validate that arr is actually an array
  if (!Array.isArray(arr))
    return "First argument must be an array";

  // Validate that callback is a function
  if (typeof callback !== "function")
    return "Callback must be a function";

  // Loop through array elements
  for (let i = 0; i < arr.length; i++) {

    // Check if index exists in array (handles sparse arrays)
    if (i in arr) {

      // Call callback with:
      // current element
      // current index
      // entire array (just like native forEach)
      callback(arr[i], i, arr);
    }
  }
};



/* TEST CASES */

console.log(" Basic Example ");

customForEach([10, 20, 30], (value, index) => {
  console.log("Value:", value, "Index:", index);
});
// Expected:
// Value: 10 Index: 0
// Value: 20 Index: 1
// Value: 30 Index: 2



console.log("\n String Array Example ");

customForEach(["a", "b", "c"], (char) => {
  console.log(char.toUpperCase());
});
// Expected:
// A
// B
// C



console.log("\n Empty Array ");

customForEach([], () => {
  console.log("Should not run");
});
// Expected: No output



console.log("\n Sparse Array ");

const sparse = [1, , 3];  // missing index 1

customForEach(sparse, (value, index) => {
  console.log("Value:", value, "Index:", index);
});
// Expected:
// Value: 1 Index: 0
// Value: 3 Index: 2



console.log("\n Invalid Array ");

console.log(customForEach("notArray", () => { }));
// Expected: First argument must be an array



console.log("\n Invalid Callback ");

console.log(customForEach([1, 2, 3], "notFunction"));
// Expected: Callback must be a function
/* ============================================================================================================ */
/* ============================================================================================================ */
/* ============================================================================================================ */
