// Task 6.1: Create an object student with properties: name, age, course, 
// and a method getDetails() that returns student information.

// Creating a student object
const student = {

    name: "Vasi",          // Student name
    age: 22,               // Student age
    course: "Computer Science", // Student course

    // Method to return student details
    getDetails() {

        // Validate name
        if (typeof this.name !== "string" || this.name.trim() === "") {
            return "Invalid name";
        }

        // Validate age
        if (typeof this.age !== "number" || this.age <= 0) {
            return "Invalid age";
        }

        // Validate course
        if (typeof this.course !== "string" || this.course.trim() === "") {
            return "Invalid course";
        }

        // Return formatted student details
        return `Name: ${this.name}, Age: ${this.age}, Course: ${this.course}`;
    }
};



/*TEST CASES*/

console.log(" Test Case 1: Valid Student ");
console.log(student.getDetails());
// Expected: Name: Vasi, Age: 22, Course: Computer Science



console.log("\n Test Case 2: Invalid Age ");
student.age = -5;                 // Modify age to invalid value
console.log(student.getDetails());
// Expected: Invalid age

student.age = 22;                 // Reset to valid age



console.log("\n Test Case 3: Invalid Name ");
student.name = "";                // Empty name
console.log(student.getDetails());
// Expected: Invalid name

student.name = "Vasi";            // Reset



console.log("\n Test Case 4: Invalid Course ");
student.course = 123;             // Invalid type
console.log(student.getDetails());
// Expected: Invalid course

student.course = "Computer Science"; // Reset
/* ============================================================================================================ */

// Task 6.2: Write a function that performs deep cloning of an object (handle nested objects).

// Function to deeply clone an object
const deepCloned = (value) => {

    // If value is null → return as is
    if (value === null) return null;

    // If value is not an object → return primitive directly
    if (typeof value !== "object") return value;

    // Handle Array separately
    if (Array.isArray(value)) {

        const clonedArray = [];                 // Create new array

        for (let i = 0; i < value.length; i++) {
            clonedArray[i] = deepCloned(value[i]); // Recursively clone each element
        }

        return clonedArray;                     // Return cloned array
    }

    // Handle Object
    const clonedObject = {};                  // Create empty object

    for (const key in value) {

        // Ensure property belongs to object itself (not prototype)
        if (Object.prototype.hasOwnProperty.call(value, key)) {

            clonedObject[key] = deepCloned(value[key]); // Recursive cloning
        }
    }

    return clonedObject;                      // Return cloned object
};



/* TEST CASES */

// Test Case 1: Simple object
const obj1 = { name: "Vasi", age: 22 };

const clone1 = deepCloned(obj1);

clone1.name = "Changed";

console.log("Original:", obj1);   // Should remain unchanged
console.log("Clone:", clone1);    // Modified copy



// Test Case 2: Nested object
const obj2 = {
    user: {
        name: "John",
        address: {
            city: "New York"
        }
    }
};

const clone2 = deepCloned(obj2);

clone2.user.address.city = "London";

console.log("\nOriginal Nested:", obj2.user.address.city);
// Expected: New York

console.log("Cloned Nested:", clone2.user.address.city);
// Expected: London



// Test Case 3: Object with array
const obj3 = {
    numbers: [1, 2, 3],
    info: {
        active: true
    }
};

const clone3 = deepCloned(obj3);

clone3.numbers[0] = 999;

console.log("\nOriginal Array:", obj3.numbers[0]);
// Expected: 1

console.log("Cloned Array:", clone3.numbers[0]);
// Expected: 999



// Test Case 4: Primitive value
console.log("\nPrimitive:", deepCloned(10));  // 10
console.log("String:", deepCloned("Hello"));  // Hello
console.log("Null:", deepCloned(null));       // null
/* ============================================================================================================ */

// Task 6.3: Create an object with computed property names based on user input.

// Function to create object with computed property name
const createDynamicObject = (key, value) => {

    // Validate key
    if (typeof key !== "string" || key.trim() === "") {
        return "Invalid key";
    }

    // Create object using computed property name
    const obj = {
        [key.trim()]: value  // ES6 computed property syntax
    };

    return obj;  // Return newly created object
};



/* TEST CASES*/

// Test Case 1: Normal usage
const user1 = createDynamicObject("name", "Vasi");
console.log("Test 1:", user1);
// Expected: { name: "Vasi" }


// Test Case 2: Number value
const user2 = createDynamicObject("age", 22);
console.log("Test 2:", user2);
// Expected: { age: 22 }


// Test Case 3: Boolean value
const user3 = createDynamicObject("isActive", true);
console.log("Test 3:", user3);
// Expected: { isActive: true }


// Test Case 4: Invalid key
console.log("Test 4:", createDynamicObject("", "value"));
// Expected: Invalid key


// Test Case 5: Key with spaces
const user5 = createDynamicObject("  course  ", "CS");
console.log("Test 5:", user5);
// Expected: { course: "CS" }
/* ============================================================================================================ */

// Task 6.4: Write code to demonstrate the difference between shallow copy 
// and deep copy using an object with nested properties.

/* ORIGINAL OBJECT (With Nested Properties)*/

const original = {
    name: "Vasi",
    age: 22,
    address: {
        city: "Bangalore",
        pin: 560001
    }
};



/* SHALLOW COPY*/

// Create shallow copy using spread operator
const shallowCopy = { ...original };   // Only top-level properties copied

// Modify nested property in shallow copy
shallowCopy.address.city = "Chennai";  // This affects original too!

console.log(" Shallow Copy Test ");

console.log("Original city:", original.address.city);
// Expected: Chennai (because nested object is shared)

console.log("Shallow city:", shallowCopy.address.city);
// Expected: Chennai



/* DEEP COPY (Manual Recursive Function) */

// Function to perform deep cloning
const deepClone = (value) => {

    if (value === null) return null;                 // Handle null
    if (typeof value !== "object") return value;    // Return primitives directly

    if (Array.isArray(value)) {                     // Handle arrays
        return value.map(item => deepClone(item));    // Recursively clone each item
    }

    const cloned = {};                              // Create new object

    for (const key in value) {
        if (Object.prototype.hasOwnProperty.call(value, key)) {
            cloned[key] = deepClone(value[key]);        // Recursive cloning
        }
    }

    return cloned;
};


// Reset original object (because shallow modified it earlier)
original.address.city = "Bangalore";

// Create deep copy
const deepCopy = deepClone(original);

// Modify nested property in deep copy
deepCopy.address.city = "Hyderabad";

console.log("\n Deep Copy Test ");

console.log("Original city:", original.address.city);
// Expected: Bangalore (unchanged)

console.log("Deep copy city:", deepCopy.address.city);
// Expected: Hyderabad



/* EDGE CASE TEST*/

// Modify top-level property in deep copy
deepCopy.name = "Changed";

console.log("\nTop-level change test:");
console.log("Original name:", original.name);  // Expected: Vasi
console.log("Deep copy name:", deepCopy.name); // Expected: Changed
/* ============================================================================================================ */

// Task 6.5: Use Object.keys(), Object.values(), and Object.entries() to iterate through an object and display its contents.

/* SAMPLE OBJECT*/

const student = {
    name: "Vasi",
    age: 22,
    course: "Computer Science",
    isActive: true
};



/* USING Object.keys()
   → Returns array of property names*/

console.log(" Using Object.keys() ");

const keys = Object.keys(student);   // Get all property names as an array

for (let i = 0; i < keys.length; i++) {  // Loop through keys array
    console.log("Key:", keys[i]);          // Print each key
}



/* USING Object.values()
   → Returns array of property values */

console.log("\n Using Object.values() ");

const values = Object.values(student);   // Get all property values

for (let i = 0; i < values.length; i++) {   // Loop through values
    console.log("Value:", values[i]);         // Print each value
}



/* USING Object.entries()
   → Returns array of [key, value] pairs*/

console.log("\n Using Object.entries() ");

const entries = Object.entries(student);   // Get array of key-value pairs

for (let i = 0; i < entries.length; i++) {  // Loop through entries

    const key = entries[i][0];               // First element → key
    const value = entries[i][1];             // Second element → value

    console.log(`${key}: ${value}`);         // Display formatted output
}



/* EDGE CASE TEST*/

console.log("\n Edge Case: Empty Object ");

const emptyObj = {};

console.log(Object.keys(emptyObj));     // Expected: []
console.log(Object.values(emptyObj));   // Expected: []
console.log(Object.entries(emptyObj));  // Expected: []
/* ============================================================================================================ */
/* ============================================================================================================ */
/* ============================================================================================================ */
/* ============================================================================================================ */
