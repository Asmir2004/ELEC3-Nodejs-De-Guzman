// NAME: YASMIEN GUILLERMO DE GUZMAN
// BLOCK: IV-BSIT-B
// ACTIVITY: N2 - MODULAR CALCULATOR
// DATE: NOVEMBER 28, 2026

// I created the add function to add two numbers.
// a and b are parameters that receive the two numbers from index.js.
function add(a, b) {
    return a + b;
}

// I created the subtract function to subtract the second number from the first number.
function subtract(a, b) {
    return a - b;
}

// I created the multiply function to multiply two numbers.
function multiply(a, b) {
    return a * b;
}

// I created the divide function to divide the first number by the second number.
// I used an if statement to check if b is 0 because dividing by zero gives Infinity.
// If b is 0, throw new Error() stops the function.
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero.");
    }

    return a / b;
}

// I created the average function to get the average of any amount of numbers.
// I used ...numbers so the function can receive many numbers and keep them in a list.
// Example: average(12, 8, 10) makes numbers = [12, 8, 10].
function average(...numbers) {
    let total = 0;

// I used a for loop to add every number in the list to the total.
    for (const number of numbers) {
        total = total + number;
    }
    return total / numbers.length;
}

// I used module.exports so index.js can use these functions.
// I put them inside { } so I can export all five functions at once.
module.exports = {
    add,
    subtract,
    multiply,
    divide,
    average
};
