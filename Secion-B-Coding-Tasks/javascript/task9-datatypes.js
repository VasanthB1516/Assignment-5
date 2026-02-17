// Task 9: Data Types & Comparison
// Task 9.1: Create examples demonstrating type coercion in JavaScript (at least 5 examples).

// 1.String + Number (Implicit Coercion)
/*  Example 1  */

const result1 = "5" + 2;

console.log(result1);         // "52"
console.log(typeof result1);  // string

// Explanation:
// When using + with a string,
// JavaScript converts the number (2) into a string
// Then performs string concatenation
// Rule: If one operand is string → + becomes concatenation.

// 2. String - Number (Implicit Coercion to Number)
/*  Example 2  */

const result2 = "5" - 2;

console.log(result2);         // 3
console.log(typeof result2);  // number

// Explanation:
// - operator forces numeric conversion
// "5" becomes number 5
// 5 - 2 = 3
// Important: -, *, / force number conversion.

// 3.Boolean + Number
/*  Example 3  */

const result3 = true + 1;

console.log(result3);         // 2
console.log(typeof result3);  // number

// Explanation:
// true becomes 1
// false becomes 0
// 1 + 1 = 2

// 4.Equality (== vs ===)
/*  Example 4  */

console.log(5 == "5");   // true
console.log(5 === "5");  // false

// Explanation:
// == performs type coercion
// "5" → converted to number 5
// === checks value AND type (no coercion)
// Always prefer === in real projects.


// 5. Null and Undefined Comparison
/*  Example 5  */

console.log(null == undefined);   // true
console.log(null === undefined);  // false

// Explanation:
// == considers null and undefined equal
// === checks strict type → different types

// 6. Empty String & Boolean Coercion
/*  Example 6  */

console.log(Boolean(""));       // false
console.log(Boolean("hello"));  // true
console.log(Boolean(0));        // false
console.log(Boolean(1));        // true

// Explanation:
// Falsy values:
// "", 0, null, undefined, NaN, false

// 7.Explicit Type Coercion
/*  Example 7  */

const num = Number("123");
const str = String(456);
const bool = Boolean(1);

console.log(num);   // 123
console.log(str);   // "456"
console.log(bool);  // true

// Explicit conversion using constructors

// Bonus
console.log([] + []);      // ""
console.log([] + 1);       // "1"
console.log({} + []);      // 0 (in some environments)

/* ============================================================================================================ */

// Task 9.2: Write a function that checks the data type of a variable 
// and returns appropriate message for all primitive and reference types.

/*Function: checkDataType
   Purpose : Identify primitive & reference types safely */

function checkDataType(value) {

    /* -----------------------------
       Step 1: Handle null separately
       Why? typeof null === "object"
    ------------------------------ */
    if (value === null) {
        return "This is null (primitive type)";
    }


    /* -----------------------------
       Step 2: Handle primitive types
    ------------------------------ */
    const basicType = typeof value;

    if (basicType === "string") {
        return "This is a string (primitive type)";
    }

    if (basicType === "number") {
        return Number.isNaN(value)
            ? "This is NaN (special number value)"
            : "This is a number (primitive type)";
    }

    if (basicType === "boolean") {
        return "This is a boolean (primitive type)";
    }

    if (basicType === "undefined") {
        return "This is undefined (primitive type)";
    }

    if (basicType === "bigint") {
        return "This is a BigInt (primitive type)";
    }

    if (basicType === "symbol") {
        return "This is a Symbol (primitive type)";
    }

    if (basicType === "function") {
        return "This is a function (reference type)";
    }


    /* -----------------------------
       Step 3: Handle reference types
       Using internal tag detection
    ------------------------------ */

    // Extract internal type string like:
    // "[object Array]" → "Array"
    const rawTag = Object.prototype.toString.call(value);
    const typeTag = rawTag.slice(8, -1);

    // Now match the typeTag
    switch (typeTag) {

        case "Array":
            return "This is an array (reference type)";

        case "Date":
            return "This is a Date object (reference type)";

        case "RegExp":
            return "This is a RegExp object (reference type)";

        case "Map":
            return "This is a Map object (reference type)";

        case "Set":
            return "This is a Set object (reference type)";

        case "WeakMap":
            return "This is a WeakMap object (reference type)";

        case "WeakSet":
            return "This is a WeakSet object (reference type)";

        case "Promise":
            return "This is a Promise object (reference type)";

        case "Object":
            return "This is a plain object (reference type)";

        default:
            return "Unknown or unsupported data type";
    }
}

// Test Cases (Including Edge Cases)
/* ===================== Primitive Tests ===================== */

console.log(checkDataType("Hello"));         // string
console.log(checkDataType(100));             // number
console.log(checkDataType(NaN));             // NaN
console.log(checkDataType(true));            // boolean
console.log(checkDataType(undefined));       // undefined
console.log(checkDataType(null));            // null
console.log(checkDataType(123n));            // BigInt
console.log(checkDataType(Symbol("id")));    // Symbol


/* ===================== Reference Tests ===================== */

console.log(checkDataType([1, 2, 3]));       // Array
console.log(checkDataType({ a: 1 }));       // Object
console.log(checkDataType(() => { }));       // Function
console.log(checkDataType(new Date()));     // Date
console.log(checkDataType(/abc/));          // RegExp
console.log(checkDataType(new Map()));      // Map
console.log(checkDataType(new Set()));      // Set
console.log(checkDataType(Promise.resolve())); // Promise


/* ===================== Edge Cases ===================== */

// Empty array
console.log(checkDataType([]));

// Empty object
console.log(checkDataType({}));

// Negative number
console.log(checkDataType(-50));

// Infinity
console.log(checkDataType(Infinity));

// Boolean false
console.log(checkDataType(false));
/* ============================================================================================================ */

// Task 9.3: Demonstrate the difference between == and === with 10 different examples.
/* ==========================================================
   Example 1: Number vs String
========================================================== */

console.log(5 == "5");    // true
console.log(5 === "5");   // false

// == converts "5" → 5
// === checks type also (number !== string)



/* ==========================================================
   Example 2: Boolean vs Number
========================================================== */

console.log(true == 1);   // true
console.log(true === 1);  // false

// true → converted to 1 in loose comparison



/* ==========================================================
   Example 3: False vs 0
========================================================== */

console.log(false == 0);   // true
console.log(false === 0);  // false

// false → converted to 0



/* ==========================================================
   Example 4: null vs undefined
========================================================== */

console.log(null == undefined);   // true
console.log(null === undefined);  // false

// Special rule: only null and undefined are equal with ==



/* ==========================================================
   Example 5: Empty String vs 0
========================================================== */

console.log("" == 0);    // true
console.log("" === 0);   // false

// "" → converted to 0



/* ==========================================================
   Example 6: Empty Array vs 0
========================================================== */

console.log([] == 0);    // true
// console.log([] === 0);   // false

// [] → converted to "" → converted to 0



/* ==========================================================
   Example 7: Empty Array vs Empty String
========================================================== */

console.log([] == "");    // true
// console.log([] === "");   // false

// [] → converted to ""



/* ==========================================================
   Example 8: Object Comparison
========================================================== */

console.log({} == {});    // false
// console.log({} === {});   // false

// Objects are compared by reference, not value



/* ==========================================================
   Example 9: NaN Comparison
========================================================== */

console.log(NaN == NaN);    // false
console.log(NaN === NaN);   // false

// NaN is NOT equal to anything, even itself



/* ==========================================================
   Example 10: String vs Boolean
========================================================== */

console.log("1" == true);   // true
console.log("1" === true);  // false

// true → converted to 1
// "1" → converted to 1


// bonus
console.log([1] == 1);    // true
// console.log([1] === 1);   // false

// [1] → "1" → 1
/* ============================================================================================================ */


// Task 9.4: Create a function that identifies truthy and falsy values from an array.

// note:Only 7 falsy values exist in JavaScript:
// false
// 0
// -0
// ""
// null
// undefined
// NaN

const separate = (arr) => {

    // Validate input — must be an array
    if (!Array.isArray(arr)) {
        return "Invalid input: Please provide an array";
    }

    return {

        /* --------------------------------------------
           truthy values:
           filter(Boolean) works because:
           - Boolean(value) converts value to true/false
           - filter keeps values where Boolean(value) === true
        --------------------------------------------- */
        truthy: arr.filter(Boolean),

        /* --------------------------------------------
           falsy values:
           !value converts value to boolean
           If value is falsy → !value becomes true
           So filter keeps falsy values
        --------------------------------------------- */
        falsy: arr.filter(value => !value)

    };
};

// Edge Test Cases
// 1.Mixed Values
const mixed = [
    0,
    1,
    "",
    "Hello",
    null,
    undefined,
    NaN,
    false,
    true,
    [],
    {},
    "0",
    " "
];

console.log(separate(mixed));
// Expected Truthy:
// 	•	1
// 	•	“Hello”
// 	•	true
// 	•	[]
// 	•	{}
// 	•	“0”
// 	•	“ “

// Expected Falsy:
// 	•	0
// 	•	“”
// 	•	null
// 	•	undefined
// 	•	NaN
// 	•	false

// 2.Empty Array
console.log(separate([]));
// Expected Output:
// { truthy: [], falsy: [] }

// 3.All Truthy
console.log(separate([1, "A", true, {}, []]));
// Falsy should be empty array.

// 4.All Falsy
console.log(separate([0, "", null, undefined, NaN, false]));
// Truthy should be empty array.

// 5. Invalid Input
console.log(separate("Not an array"));
// Expected:
// "Invalid input: Please provide an array"

/* ============================================================================================================ */
/* ============================================================================================================ */
/* ============================================================================================================ */
/* ============================================================================================================ */
