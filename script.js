// --- Step 2: Conditional Statements ---
// Subtask 2.1: Add condition logic
console.log("--- Section 1: Conditions ---");

let score = 85;

if (score >= 90) {
    console.log("Grade: A - Excellent work!");
} else if (score >= 75) {
    console.log("Grade: B - Well done!");
} else {
    console.log("Grade: C - Keep practicing!");
}

// --- Step 3: Implement Loops ---
// Subtask 3.1: Add loop examples
console.log("\n--- Section 2: Loops ---");

console.log("Counting from 1 to 5 using a For Loop:");
for (let i = 1; i <= 5; i++) {
    console.log("Number:", i);
}

// --- Step 4: Implement Functions ---
// Subtask 4.1: Create reusable functions
console.log("\n--- Section 3: Functions ---");

function calculateArea(width, height) {
    return width * height;
}

const greetUser = (name) => {
    console.log(`Hello, ${name}! Welcome to the JavaScript Lab.`);
};

// Calling the reusable functions
greetUser("Student");
let area = calculateArea(10, 5);
console.log("The area of the rectangle is:", area);