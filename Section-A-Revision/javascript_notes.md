# 📘 SECTION A -- JAVASCRIPT REVISION NOTES

------------------------------------------------------------------------

# 🔹 A.3 JavaScript Introduction & V8 Engine

## 📖 Definition

JavaScript is a single-threaded, interpreted, high-level programming
language used to create dynamic web applications.\
It runs inside browsers and also outside browsers using Node.js.

The V8 Engine (used in Chrome & Node.js) executes JavaScript code.

------------------------------------------------------------------------

## ⚙️ V8 Engine Architecture

1.  Parser → Converts JS code into AST (Abstract Syntax Tree)\
2.  Ignition (Interpreter) → Converts AST into Bytecode\
3.  TurboFan (Optimizing Compiler) → Optimizes frequently used code into
    machine code\
4.  Memory Heap → Stores objects & variables\
5.  Call Stack → Manages function execution

------------------------------------------------------------------------

## 🔥 Just-In-Time (JIT) Compilation

JIT compiles code during execution instead of before execution.

Flow:\
JS Code → Parser → AST → Ignition → Bytecode → TurboFan → Optimized
Machine Code

------------------------------------------------------------------------

## 📦 Memory Heap vs Call Stack

Call Stack\
- Stores execution context\
- Follows LIFO (Last In First Out)\
- Handles function calls

Memory Heap\
- Stores objects and reference data\
- Dynamic memory allocation

------------------------------------------------------------------------

## 🌍 Event Loop & Asynchronous Execution

JavaScript is single-threaded but handles asynchronous tasks using:

-   Call Stack\
-   Web APIs\
-   Callback Queue\
-   Event Loop

The Event Loop continuously checks if the Call Stack is empty and moves
callback functions from the queue to the stack.

------------------------------------------------------------------------

## 💡 Example

``` js
console.log("Start");

setTimeout(() => {
  console.log("Async Task");
}, 1000);

console.log("End");
```

Output: Start\
End\
Async Task

------------------------------------------------------------------------

## 🌍 Real-World Use Case

-   Handling API calls\
-   Managing UI updates\
-   Running async tasks without blocking UI

------------------------------------------------------------------------

## ✅ Quick Revision Answers

1.  V8 executes JS using Parser → AST → Ignition → TurboFan (JIT
    execution).\
2.  Ignition interprets bytecode; TurboFan optimizes hot code.\
3.  JIT improves performance by compiling frequently used code into
    optimized machine code.\
4.  Call Stack manages execution context; Memory Heap stores objects.

------------------------------------------------------------------------

# 🔹 A.2 Variables (var, let, const)

## 📖 Definition

Variables are containers used to store data values.

------------------------------------------------------------------------

## ⚙️ Syntax

``` js
var a = 10;
let b = 20;
const c = 30;
```

------------------------------------------------------------------------

## 📌 Key Differences

var\
- Function-scoped\
- Hoisted with undefined\
- Can redeclare and reassign

let\
- Block-scoped\
- Hoisted but in Temporal Dead Zone\
- Cannot redeclare, can reassign

const\
- Block-scoped\
- Must initialize during declaration\
- Cannot reassign

------------------------------------------------------------------------

## 💡 Example

``` js
if(true){
  var x = 10;
  let y = 20;
}

console.log(x); 
console.log(y); // Error
```

------------------------------------------------------------------------

## 🌍 Real-World Use Case

Use let when value changes.\
Use const when value should not change.\
Avoid var in modern JavaScript.

------------------------------------------------------------------------

## ✅ Quick Revision Answers

1.  var = function-scoped; let/const = block-scoped.\
2.  TDZ = time between hoisting and initialization of let/const.\
3.  Accessing let before declaration → ReferenceError.\
4.  const object properties can change, but reference cannot.

------------------------------------------------------------------------

# 🔹 A.3 Hoisting

## 📖 Definition

Hoisting is JavaScript's behavior of moving declarations to the top
during the creation phase.

------------------------------------------------------------------------

## ⚙️ Example

``` js
console.log(a);
var a = 10;
```

Output: undefined

------------------------------------------------------------------------

## 🔍 Function Hoisting

Function declarations are fully hoisted.\
Function expressions are not hoisted.

------------------------------------------------------------------------

## 🌍 Real-World Use Case

Prevents scope-related bugs and unexpected undefined behavior.

------------------------------------------------------------------------

## ✅ Quick Revision Answers

1.  var hoisted as undefined; let/const hoisted but in TDZ.\
2.  Function declaration hoisted fully; function expression not.\
3.  Creation phase = memory allocation; Execution phase = line-by-line
    execution.

------------------------------------------------------------------------

# 🔹 A.5 Functions

## 📖 Definition

A function is a reusable block of code designed to perform a specific
task.\
Functions are first-class citizens.

------------------------------------------------------------------------

## ⚙️ Syntax

Function Declaration

``` js
function greet(name) {
  return `Hello ${name}`;
}
```

Function Expression

``` js
const greet = function(name) {
  return `Hello ${name}`;
};
```

Arrow Function

``` js
const greet = (name) => `Hello ${name}`;
```

------------------------------------------------------------------------

## 📌 Default Parameter

``` js
function greet(name = "Guest") {
  return `Hello ${name}`;
}
```

------------------------------------------------------------------------

## 📌 Rest Parameter

``` js
function sum(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}
```

------------------------------------------------------------------------

## 📌 IIFE

``` js
(function() {
  console.log("Runs immediately");
})();
```

------------------------------------------------------------------------

## 🌍 Real-World Use Case

Reusable logic, API utilities, validation, modular programming.

------------------------------------------------------------------------

## ✅ Quick Revision Answers

1.  Declaration hoisted; arrow has no own this.\
2.  Default gives fallback; Rest collects multiple args.\
3.  IIFE prevents global scope pollution.\
4.  Functions are first-class → treated like variables.

------------------------------------------------------------------------

# 🔹 A.6 Higher-Order Functions

## 📖 Definition

Function that takes another function as argument OR returns a function.

------------------------------------------------------------------------

## ⚙️ map()

``` js
[1,2,3].map(n => n * 2);
```

## ⚙️ filter()

``` js
[1,2,3,4].filter(n => n % 2 === 0);
```

## ⚙️ reduce()

``` js
[1,2,3].reduce((acc, curr) => acc + curr, 0);
```

## ⚙️ forEach()

``` js
[1,2,3].forEach(n => console.log(n));
```

------------------------------------------------------------------------

## 🌍 Real-World Use Case

Data transformation, filtering products, calculating totals.

------------------------------------------------------------------------

## ✅ Quick Revision Answers

1.  HOF accepts or returns functions.\
2.  map() takes a callback function.\
3.  Important for abstraction and reusable logic.

------------------------------------------------------------------------

# 🔹 A.7 Callback Functions

## 📖 Definition

A callback is a function passed as an argument to another function and
executed later.

------------------------------------------------------------------------

## ⚙️ Example

``` js
setTimeout(() => console.log("Done"), 1000);
```

------------------------------------------------------------------------

## 🌍 Real-World Use Case

API calls, event listeners, async operations.

------------------------------------------------------------------------

## ✅ Quick Revision Answers

1.  Callback executes after main function logic.\
2.  Sync = immediate; Async = delayed via event loop.

------------------------------------------------------------------------

# 🔹 A.8 Objects

## 📖 Definition

An object is a collection of key-value pairs representing real-world
entities.

------------------------------------------------------------------------

## ⚙️ Syntax

``` js
const user = {
  name: "Avinash",
  age: 22
};
```

------------------------------------------------------------------------

## 🌍 Real-World Use Case

User profiles, product data, configuration objects.

------------------------------------------------------------------------

## ✅ Quick Revision Answers

1.  Created using literal, constructor, Object.create().\
2.  delete removes property.\
3.  Shallow copy copies first level; deep copy copies nested objects.

------------------------------------------------------------------------

# 🔹 A.9 Arrays & Array Methods

## 📖 Definition

An array is an ordered collection of elements.

------------------------------------------------------------------------

## ⚙️ Example

``` js
const sum = [1,2,3].reduce((acc, curr) => acc + curr, 0);
```

------------------------------------------------------------------------

## 🌍 Real-World Use Case

Cart totals, filtering data, transforming API responses.

------------------------------------------------------------------------

## ✅ Quick Revision Answers

1.  map = transform; filter = condition; reduce = single value.\
2.  map returns new array; forEach returns undefined.

------------------------------------------------------------------------

# 🔹 A.10 Destructuring

## 📖 Definition

Destructuring extracts values from arrays or objects into variables.

------------------------------------------------------------------------

## ⚙️ Example

``` js
const { name } = { name: "JS" };
```

------------------------------------------------------------------------

## 🌍 Real-World Use Case

React props handling, cleaner assignments.

------------------------------------------------------------------------

## ✅ Quick Revision Answers

1.  Array destructuring = position-based; Object = key-based.\
2.  Default values using = operator.

------------------------------------------------------------------------

# 🔹 A.11 Data Types & Data Comparison

## 📖 Definition

JavaScript has Primitive and Reference data types.

Primitive: String, Number, Boolean, Null, Undefined, Symbol, BigInt\
Reference: Object, Array, Function

------------------------------------------------------------------------

## ⚙️ Example

``` js
5 === "5"; // false
```

------------------------------------------------------------------------

## 🌍 Real-World Use Case

Form validation, strict comparisons, conditional rendering.

------------------------------------------------------------------------

## ✅ Quick Revision Answers

1.  7 primitive types.\
2.  == allows coercion; === strict comparison.\
3.  Falsy values: false, 0, "", null, undefined, NaN.\
4.  Type coercion = automatic or explicit type conversion.

------------------------------------------------------------------------

🔥 END OF SECTION A NOTES

Say "Approved -- create .md file" for next section if needed.
