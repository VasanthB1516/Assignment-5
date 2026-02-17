// Task 10: Combined Challenge
// Task 10.1: Create a Bank Account object with the following:
// .Properties: accountNumber, accountHolder, balance
// // .Methods: deposit(amount), withdraw(amount), getBalance(), getStatement()
// // .Use closures to make balance private
// .Implement proper validation


function createBankAccount(accountNumber, accountHolder, initialBalance = 0) {
    if (!accountNumber || typeof accountNumber !== "string") {
        throw new Error("Invalid account number");
    }

    if (!accountHolder || typeof accountHolder !== "string") {
        throw new Error("Invalid account holder name");
    }

    if (typeof initialBalance !== "number" || initialBalance < 0) {
        throw new Error("Initial balance must be a non-negative number");
    }

    let balance = initialBalance;
    const transactions = [];
    return {
        accountNumber,
        accountHolder,
        deposit(amount) {

            if (typeof amount !== "number" || amount <= 0) {
                return "Deposit amount must be a positive number";
            }

            balance += amount;
            transactions.push(`Deposited: ${amount}`);

            return `Deposit successful. New balance: ${balance}`;
        },

        withdraw(amount) {

            if (typeof amount !== "number" || amount <= 0) {
                return "Withdrawal amount must be a positive number";
            }

            if (amount > balance) {
                return "Insufficient funds";
            }

            balance -= amount;
            transactions.push(`Withdrawn: ${amount}`);

            return `Withdrawal successful. Remaining balance: ${balance}`;
        },

        getBalance() {
            return `Current balance: ${balance}`;
        },

        getStatement() {
            return {
                accountNumber,
                accountHolder,
                balance,
                transactions
            };
        }

    };
}

const myAccount = createBankAccount("ACC123", "Vasi", 1000);

console.log(myAccount.getBalance());
// Current balance: 1000

console.log(myAccount.deposit(500));
// Deposit successful. New balance: 1500

console.log(myAccount.withdraw(300));
// Withdrawal successful. Remaining balance: 1200

console.log(myAccount.getStatement());


// Edge Case Testing
// 1. Invalid Deposit
console.log(myAccount.deposit(-100));
// Deposit amount must be a positive number

// 2. Withdraw More Than Balance
console.log(myAccount.withdraw(5000));
// Insufficient funds

// 3. Invalid Withdraw Input
console.log(myAccount.withdraw("100"));
// Withdrawal amount must be a positive number

// 4.Invalid Account Creation
createBankAccount("", "John", 100);
// Throws: Invalid account number

/* ============================================================================================================ */

// Task 10.2: Create an array of products with properties: id, name, price, category. Implement the following:
// .Function to filter products by category
// // .Function to find products within a price range
// // .Function to calculate total value of all products
// // .Function to get the most expensive product
// .Use appropriate array methods


const products = [
    { id: 1, name: "Laptop", price: 80000, category: "Electronics" },
    { id: 2, name: "Headphones", price: 2000, category: "Electronics" },
    { id: 3, name: "Shirt", price: 1500, category: "Clothing" },
    { id: 4, name: "Shoes", price: 3000, category: "Clothing" },
    { id: 5, name: "Coffee Maker", price: 5000, category: "Home Appliances" }
];

//  Filter Products by Category
function filterByCategory(productArray, category) {

    if (!Array.isArray(productArray)) {
        return "Invalid product list";
    }

    return productArray.filter(product =>
        product.category.toLowerCase() === category.toLowerCase()
    );
}
console.log(filterByCategory(products, "Electronics"));
// Returns all electronics

console.log(filterByCategory(products, "clothing"));
// Case insensitive

console.log(filterByCategory(products, "Toys"));
// []

console.log(filterByCategory([], "Electronics"));
// []


// 2.Find Products Within Price Range

function filterByPriceRange(productArray, min, max) {

    if (!Array.isArray(productArray)) {
        return "Invalid product list";
    }

    if (typeof min !== "number" || typeof max !== "number") {
        return "Price range must be numbers";
    }

    return productArray.filter(product =>
        product.price >= min && product.price <= max
    );
}
console.log(filterByPriceRange(products, 1000, 6000));
// Returns mid range products

console.log(filterByPriceRange(products, 100000, 200000));
// []

console.log(filterByPriceRange(products, "1000", 6000));
// Price range must be numbers

// 3.Calculate Total Value of All Products

function calculateTotalValue(productArray) {

    if (!Array.isArray(productArray)) {
        return "Invalid product list";
    }

    return productArray.reduce((total, product) => total + product.price, 0);
}
console.log(calculateTotalValue(products));
// Total of all prices

console.log(calculateTotalValue([]));
// 0

// 4.Get Most Expensive Product

function getMostExpensiveProduct(productArray) {

    if (!Array.isArray(productArray) || productArray.length === 0) {
        return "No products available";
    }

    return productArray.reduce((maxProduct, currentProduct) =>
        currentProduct.price > maxProduct.price
            ? currentProduct
            : maxProduct
    );
}
console.log(getMostExpensiveProduct(products));
// Returns Laptop (80000)

console.log(getMostExpensiveProduct([]));
// No products available


/* ============================================================================================================ */

// Task 10.3: Create a Student Management System:
// .Array of student objects with: id, name, marks (array of subjects)
// // .Calculate average marks for each student using map() and reduce()
// // .Filter students with average > 75
// // .Find the topper student
// .Generate a report card for each student

const students = [
    { id: 1, name: "Arjun", marks: [85, 78, 92, 88] },
    { id: 2, name: "Meera", marks: [65, 70, 60, 72] },
    { id: 3, name: "Rahul", marks: [90, 95, 93, 97] },
    { id: 4, name: "Sneha", marks: [75, 80, 79, 82] }
];
// 1. Calculate Average Marks (Using map() + reduce())

function calculateAverages(studentArray) {

    if (!Array.isArray(studentArray)) {
        return "Invalid student data";
    }

    return studentArray.map(student => {

        const total = student.marks.reduce((sum, mark) => sum + mark, 0);

        const average = total / student.marks.length;

        return {
            ...student,
            average: Number(average.toFixed(2)) // round to 2 decimals
        };
    });
}
const studentsWithAverage = calculateAverages(students);
console.log(studentsWithAverage);


// 2.Filter Students with Average > 75

function filterTopStudents(studentArray) {

    return studentArray.filter(student => student.average > 75);
}
const topStudents = filterTopStudents(studentsWithAverage);
console.log(topStudents);

// 3.Find the Topper Student

function findTopper(studentArray) {

    if (!Array.isArray(studentArray) || studentArray.length === 0) {
        return "No students available";
    }

    return studentArray.reduce((topper, current) =>
        current.average > topper.average ? current : topper
    );
}
const topper = findTopper(studentsWithAverage);
console.log("Topper:", topper);

// 4.Generate Report Card for Each Student

function generateReportCards(studentArray) {

    return studentArray.map(student => {

        const grade =
            student.average >= 90 ? "A+" :
                student.average >= 80 ? "A" :
                    student.average >= 70 ? "B" :
                        student.average >= 60 ? "C" :
                            "Fail";

        return `
----------------------------------------
Report Card
----------------------------------------
ID      : ${student.id}
Name    : ${student.name}
Marks   : ${student.marks.join(", ")}
Average : ${student.average}
Grade   : ${grade}
----------------------------------------
`;
    });
}
const reportCards = generateReportCards(studentsWithAverage);
reportCards.forEach(report => console.log(report));

// // Complete Execution Flow
// const studentsWithAverage = calculateAverages(students);

// const topStudents = filterTopStudents(studentsWithAverage);

// const topper = findTopper(studentsWithAverage);

// const reportCards = generateReportCards(studentsWithAverage);

// console.log("Students with Average:", studentsWithAverage);
// console.log("Students > 75 Average:", topStudents);
// console.log("Topper:", topper);
// reportCards.forEach(report => console.log(report));