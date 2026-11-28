// NAME: YASMIEN GUILLERMO DE GUZMAN
// BLOCK: IV-BSIT-B
// ACTIVITY: N2 - MODULAR CALCULATOR
// DATE: NOVEMBER 28, 2026

// I created the formatResult function to build the output.
function formatResult(operation, numbers, result) {

// I used an if statement because average can have many numbers.
// I used join(", ") to show all the numbers in one line. Example: Average of 12, 8, 10 = 10
    if (operation === "average") {
        return `Average of ${numbers.join(", ")} = ${result}`;
    }

// The other operations use only the first two numbers. Example: 12 + 8 = 20
    return `${numbers[0]} ${operation} ${numbers[1]} = ${result}`;
}

// I used module.exports so index.js can use this function.
module.exports = formatResult;