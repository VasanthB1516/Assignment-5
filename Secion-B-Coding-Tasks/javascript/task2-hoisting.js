// Task 2.1: Predict and explain the output of the following code:
// console.log(a);
// var a = 10;
// console.log(a);
// console.log(b);
// let b = 20;
// console.log(b);

console.log(a);        // var is hoisted and initialized as undefined → prints: undefined

var a = 10;            // Variable 'a' is assigned value 10

console.log(a);        // Now 'a' holds 10 → prints: 10

console.log(b);        // 'b' is in Temporal Dead Zone → ReferenceError occurs here

let b = 20;            // This line never executes due to error above

console.log(b);        // This line also never executes

// OUTPUT:undefined
// 10
// ReferenceError: Cannot access 'b' before initialization


/* ============================================================================================================ */
// Task 2.3: Write code that demonstrates Temporal Dead Zone with let and const.
function demonstrateTDZ() {                       // Function to show TDZ behavior

    console.log("LET TDZ Example");

    try {
        console.log(x);                           // Access before initialization → TDZ error
    } catch (error) {                             // Catching ReferenceError
        console.log("Error:", error.message);
    }

    let x = 100;                                  // 'x' initialized here
    console.log("After initialization:", x);      // Prints 100



    console.log("\nCONST TDZ Example");

    try {
        console.log(y);                           // Access before initialization → TDZ error
    } catch (error) {
        console.log("Error:", error.message);
    }

    const y = 200;                                // Must initialize at declaration
    console.log("After initialization:", y);      // Prints 200
}

demonstrateTDZ();                                 // Call function


/* ============================================================================================================ */

