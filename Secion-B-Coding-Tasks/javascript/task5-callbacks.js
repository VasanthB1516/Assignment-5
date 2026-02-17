// Task 5.1: Create a function processArray(arr, callback) 
// that processes each element using the callback function[web:52].

// Higher-order function named 'processArray'
// arr → input array
// callback → function that defines how each element should be processed
const processArray = (arr, callback) => {

    // Validate that arr is an array
    if (!Array.isArray(arr))
        return "First argument must be an array";

    // Validate that callback is a function
    if (typeof callback !== "function")
        return "Callback must be a function";

    const result = [];  // Store processed results

    // Loop through array elements
    for (let i = 0; i < arr.length; i++) {

        // Handle sparse arrays (skip empty slots)
        if (i in arr) {

            // Process element using callback
            // Pass element, index, and entire array (like native methods)
            const processedValue = callback(arr[i], i, arr);

            // Store result
            result.push(processedValue);
        }
    }

    return result;  // Return new processed array
};



/*  TEST CASES */

console.log(" Multiply by 2 ");

const numbers = [1, 2, 3, 4];

const doubled = processArray(numbers, (value) => value * 2);

console.log(doubled);
// Expected: [2, 4, 6, 8]



console.log("\n Convert to Uppercase ");

const words = ["hello", "world"];

const upper = processArray(words, (word) => word.toUpperCase());

console.log(upper);
// Expected: ["HELLO", "WORLD"]



console.log("\n Add Index to Value ");

const withIndex = processArray([10, 20, 30], (value, index) => value + index);

console.log(withIndex);
// Expected: [10, 21, 32]



console.log("\n Sparse Array ");

const sparse = [1, , 3];  // Missing index 1

const processedSparse = processArray(sparse, (value) => value * 10);

console.log(processedSparse);
// Expected: [10, 30]



console.log("\n Empty Array ");

console.log(processArray([], (x) => x));
// Expected: []



console.log("\n Invalid Array ");

console.log(processArray("notArray", (x) => x));
// Expected: First argument must be an array



console.log("\n Invalid Callback ");

console.log(processArray([1, 2, 3], "notFunction"));
// Expected: Callback must be a function

/* ============================================================================================================ */

// Task 5.2: Create a function calculator(a, b, operationCallback)
//  where operations (add, subtract, multiply, divide) are passed as callbacks.

// Higher-order function named 'calculator'
// a, b → numbers to perform operation on
// operationCallback → function that defines the math operation
const calculator = (a, b, operationCallback) => {

    // Validate inputs are valid finite numbers
    if (typeof a !== "number" || typeof b !== "number" ||
        !Number.isFinite(a) || !Number.isFinite(b)) {
        return "Inputs must be valid numbers";
    }

    // Validate that operationCallback is a function
    if (typeof operationCallback !== "function") {
        return "Operation callback must be a function";
    }

    // Execute the callback and return result
    return operationCallback(a, b);
};


/* OPERATION CALLBACKS */

// Addition
const add = (x, y) => x + y;

// Subtraction
const subtract = (x, y) => x - y;

// Multiplication
const multiply = (x, y) => x * y;

// Division (with zero handling)
const divide = (x, y) => {
    if (y === 0) return "Cannot divide by zero";
    return x / y;
};


/* TEST CASES*/

console.log(" Addition ");
console.log(calculator(10, 5, add));
// Expected: 15


console.log("\n Subtraction ");
console.log(calculator(10, 5, subtract));
// Expected: 5


console.log("\n Multiplication ");
console.log(calculator(10, 5, multiply));
// Expected: 50


console.log("\n Division ");
console.log(calculator(10, 2, divide));
// Expected: 5

console.log(calculator(10, 0, divide));
// Expected: Cannot divide by zero


console.log("\n Invalid Numbers ");
console.log(calculator("a", 5, add));
// Expected: Inputs must be valid numbers


console.log("\n Invalid Callback ");
console.log(calculator(10, 5, "notFunction"));
// Expected: Operation callback must be a function
/* ============================================================================================================ */

// Task 5.3: Simulate asynchronous behavior: Create fetchData(callback) 
// that uses setTimeout to mimic API call and executes callback with data after 2 seconds.

// Function named 'fetchData'
// callback → function to execute after "API response"
const fetchData = (callback) => {

    // Validate that callback is a function
    if (typeof callback !== "function") {
        return "Callback must be a function";
    }

    console.log("Fetching data...");  // Simulating request start

    // setTimeout simulates asynchronous behavior
    // After 2000 milliseconds (2 seconds),
    // the callback function will be executed
    setTimeout(() => {

        // Simulated data returned from API
        const data = {
            id: 1,
            name: "Sample Data",
            status: "Success"
        };

        // Execute callback and pass data
        callback(data);

    }, 2000); // 2 seconds delay
};



/* TEST CASES*/

console.log(" Valid Callback ");

fetchData((response) => {
    console.log("Data received:", response);
});

// Expected Output:
// Fetching data...
// (after 2 seconds)
// Data received: { id: 1, name: "Sample Data", status: "Success" }



console.log("\n Invalid Callback ");

console.log(fetchData("notFunction"));
// Expected:
// Callback must be a function
/* ============================================================================================================ */

// Task 5.4: Create downloadFile(filename, onSuccess, onError) 
// that randomly succeeds or fails and calls appropriate callback.

// Function to simulate file download
// filename → name of file to download
// onSuccess → callback if download succeeds
// onError → callback if download fails
const downloadFile = (filename, onSuccess, onError) => {

    // Validate filename
    if (typeof filename !== "string" || filename.trim() === "") {
        return "Invalid filename";
    }

    // Validate success callback
    if (typeof onSuccess !== "function") {
        return "onSuccess must be a function";
    }

    // Validate error callback
    if (typeof onError !== "function") {
        return "onError must be a function";
    }

    console.log(`Starting download for: ${filename}`);

    // Simulate async behavior (like network delay)
    setTimeout(() => {

        // Generate random boolean (true or false)
        const isSuccess = Math.random() > 0.5;

        if (isSuccess) {
            // If success → call onSuccess callback
            onSuccess(`File "${filename}" downloaded successfully.`);
        } else {
            // If failure → call onError callback
            onError(`Failed to download "${filename}". Network error.`);
        }

    }, 2000); // 2 seconds delay
};



/* TEST CASES */

console.log(" Test Case 1: Valid Download ");

downloadFile(
    "report.pdf",
    (message) => {
        console.log("SUCCESS:", message);
    },
    (error) => {
        console.log("ERROR:", error);
    }
);

// Expected:
// Starting download for: report.pdf
// (after 2 seconds)
// Either SUCCESS or ERROR randomly



console.log("\n Test Case 2: Invalid Filename ");
console.log(downloadFile("", () => { }, () => { }));
// Expected: Invalid filename



console.log("\n Test Case 3: Missing Success Callback ");
console.log(downloadFile("file.txt", "notFunction", () => { }));
// Expected: onSuccess must be a function



console.log("\n Test Case 4: Missing Error Callback ");
console.log(downloadFile("file.txt", () => { }, "notFunction"));
// Expected: onError must be a function
/* ============================================================================================================ */

// Task 5.5: Implement a custom sort function that accepts an array and a comparison callback function.

// Custom sort function
// arr → array to be sorted
// compareFn → callback that defines sorting logic
const customSort = (arr, compareFn) => {

    // Validate array input
    if (!Array.isArray(arr)) {
        return "Invalid input: First argument must be an array";
    }

    // Validate callback
    if (typeof compareFn !== "function") {
        return "Invalid input: Comparison function required";
    }

    // Create a copy of array (to avoid mutating original array)
    const result = [...arr];

    const length = result.length;

    // Bubble Sort algorithm
    for (let i = 0; i < length - 1; i++) {              // Outer loop
        for (let j = 0; j < length - i - 1; j++) {        // Inner loop

            // If compareFn > 0 → swap elements
            if (compareFn(result[j], result[j + 1]) > 0) {

                // Swap using destructuring
                [result[j], result[j + 1]] =
                    [result[j + 1], result[j]];

            }
        }
    }

    return result;  // Return sorted array copy
};



/* TEST CASES */

// Test Case 1: Ascending numbers
console.log("Ascending:");
console.log(
    customSort([5, 2, 9, 1], (a, b) => a - b)
);
// Expected: [1, 2, 5, 9]


// Test Case 2: Descending numbers
console.log("\nDescending:");
console.log(
    customSort([5, 2, 9, 1], (a, b) => b - a)
);
// Expected: [9, 5, 2, 1]


// Test Case 3: Sorting strings alphabetically
console.log("\nAlphabetical:");
console.log(
    customSort(["banana", "apple", "cherry"],
        (a, b) => a > b ? 1 : -1)
);
// Expected: ["apple", "banana", "cherry"]


// Test Case 4: Invalid array
console.log("\nInvalid Array:");
console.log(
    customSort("notArray", (a, b) => a - b)
);
// Expected: Invalid input message


// Test Case 5: Missing callback
console.log("\nMissing Callback:");
console.log(
    customSort([1, 2, 3])
);
// Expected: Invalid input message
/* ============================================================================================================ */
/* ============================================================================================================ */
/* ============================================================================================================ */
