

// Task 2.2: Create a function that demonstrates the difference between var, let, and const in loops.

function demonstrateLoopDifference() {   // Function to test scoping behavior

    console.log("VAR Example");

    for (var i = 0; i < 3; i++) {        // 'var' is function-scoped (NOT block-scoped)
        setTimeout(() => {               // Arrow function keeps reference to same 'i'
            console.log("var i:", i);    // All callbacks use final value of i
        }, 0);
    }

    console.log("Outside loop (var):", i); // 'i' is accessible outside loop → prints 3



    console.log("LET Example");

    for (let j = 0; j < 3; j++) {        // 'let' is block-scoped
        setTimeout(() => {               // Each iteration creates new 'j'
            console.log("let j:", j);    // Prints 0, 1, 2 correctly
        }, 0);
    }

    try {
        console.log(j);                  // 'j' not accessible outside loop
    } catch (error) {                    // Catching ReferenceError
        console.log("let not accessible outside loop:", error.message);
    }



    console.log("CONST Example");

    for (let k = 0; k < 3; k++) {        // Loop counter must be 'let'
        const value = k;                 // New constant created each iteration

        setTimeout(() => {
            console.log("const value:", value);  // Correctly prints 0,1,2
        }, 0);
    }

    // Edge Case: const cannot be reassigned
    try {
        const test = 1;                  // Declared constant
        // test = 2;                     // Uncommenting would throw TypeError
    } catch (error) {
        console.log(error.message);
    }
}

demonstrateLoopDifference();             // Call function

// EXPECTED OUTPUT:
// VAR Example
// Outside loop (var): 3
// var i: 3
// var i: 3
// var i: 3

// LET Example
// let j: 0
// let j: 1
// let j: 2
// let not accessible outside loop: j is not defined

// CONST Example
// const value: 0
// const value: 1
// const value: 2

/* ============================================================================================================ */

