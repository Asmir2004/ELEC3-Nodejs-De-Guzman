// NAME: YASMIEN GUILLERMO DE GUZMAN
// BLOCK: IV-BSIT-B
// ACTIVITY: N2 - MODULAR CALCULATOR
// DATE: NOVEMBER 28, 2026

// I used require('fs') to create and manage files.
const fs = require('fs');
// I used require('path') to manage file and folder paths.
const path = require('path');

// I used path.join() to get the correct folder path.
const folder = path.join(__dirname, 'files'); // I created a folder named files.
// I used mkdirSync() to creates the folder if it does not exist.
fs.mkdirSync(folder, { recursive: true });

// I used process.argv to get the inputs entered in the terminal.
// I used command, fileName, and content to store the user's inputs.
const [command, fileName, content] = process.argv.slice(2); //I used slice(2) to remove the first two default arguments.

// I created a function named createFile() to handle file creation.
function createFile(name, text) {
    const filePath = path.join(folder, name); // path.join() get the complete file path (index.js).
    fs.writeFileSync(filePath, text); //writeFileSync() creates the file and writes its content"hello".
    console.log(`Created: ${name}`); //displays a confirmation message example: Notes.txt.
}

// if checks if the user entered a command.
// If no command is entered, it displays 'Please type a command.'
if (!command) {
    console.log('Please type a command.');

// to checks if the command is create. For example node index.js create notes.txt "Hello"
// It also checks if the user provided a file name. If both conditions are true, it calls the createFile() function.
} else if (command === 'create' && fileName) {
    createFile(fileName, content || ''); // If no content is provided, it uses an empty string ('').

// else handles invalid commands or missing file names.
} else {
    console.log('Unknown command or missing file name.');
}