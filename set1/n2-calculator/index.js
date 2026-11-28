// NAME: YASMIEN GUILLERMO DE GUZMAN
// BLOCK: IV-BSIT-B
// ACTIVITY: N2 - MODULAR CALCULATOR
// DATE: NOVEMBER 28, 2026

// I used require() to import my own modules, operations.js and formatter.js.
// operations.js contains the calculator functions.
// formatter.js contains the function that builds the output line.
const operations = require("./operations");
const formatResult = require("./formatter");

// I used require("os") to get the OS module.
const os = require("os");

// I used process.argv to get what I typed in the terminal.
// I used Number() because everything typed in the terminal is text. 
// Without Number(), 12 + 8 will become "128" instead of 20.
const operation = process.argv[2]; //add

// I used slice(3) to get all the numbers after the operation.
const numbers = process.argv.slice(3).map(Number); // I used map(Number) to change each text into a real number.

// I used an if statement to check if the numbers are valid.
// If a number is missing or is not a number (like "abc"), the program shows an error and stops.
// I used some() to check if any of the numbers is not valid.
if (numbers.length < 2 || numbers.some((n) => !Number.isFinite(n))) {
    console.log("Error: Please provide at least two valid numbers.");

// process.exit(1) stops the program. The 1 means there was an error.
    process.exit(1);
}

// I used os.hostname() to show the name of my computer.
console.log("Calculated on " + os.hostname());

// I used try and catch to handle errors.
// If something goes wrong inside try, catch shows the error message.
try {
// I used let because their values change depending on the operation.
// result will keep the answer. 
// symbol will keep the sign (+, -, *, /) to show in the output.
    let result;
    let symbol;

// I used switch because I am checking one value (operation).
// I used break to stops the switch so it will not run the other cases.
    switch (operation) {
        case "add":
            result = operations.add(numbers[0], numbers[1]);
            symbol = "+";
            break;

        case "subtract":
            result = operations.subtract(numbers[0], numbers[1]);
            symbol = "-";
            break;

        case "multiply":
            result = operations.multiply(numbers[0], numbers[1]);
            symbol = "*";
            break;

        case "divide":
            result = operations.divide(numbers[0], numbers[1]);
            symbol = "/";
            break;

// I used ...numbers to send all the numbers to the average function.
        case "average":
            result = operations.average(...numbers);
            symbol = "average";
            break;

// default runs when the operation is not in the list (example: exponent).
        default:
            throw new Error("Unknown operation. Use add, subtract, multiply, divide, or average.");
    }

// I used formatResult to print the answer in one line.
    console.log(formatResult(symbol, numbers, result));

} catch (error) {
    console.log("Error:", error.message);

// process.exitCode = 1 marks that there was an error, but the program still ends normally.
    process.exitCode = 1;
}


// EXPLANATION
// In this activity I learned that a module is a separate file that shares its functions so other files can use them with require().
// operations.js and formatter.js are my own modules, and os is a built-in module.
// process.argv stores what I typed in the terminal, and they are all text.
// That is why I used Number() before doing any calculation.
