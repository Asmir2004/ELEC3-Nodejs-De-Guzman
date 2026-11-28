// NAME: YASMIEN GUILLERMO DE GUZMAN
// BLOCK: IV-BSIT-B
// ACTIVITY: N2 - MODULAR CALCULATOR
// DATE: NOVEMBER 28, 2026

// I used require('fs') to create and manage files.
const fs = require('fs');
// I used require('path') to manage file and folder paths.
const path = require('path');

// I used path.join() to build the path of the files folder.
const folder = path.join(__dirname, 'files');
// I used mkdirSync() to create the folder if it does not exist.
fs.mkdirSync(folder, { recursive: true });

// I used process.argv to get the inputs entered in the terminal.
// slice(2) removes the first two default arguments.
const [command, fileName, content] = process.argv.slice(2);

// createFile() handles file creation.
function createFile(name, text) {
    const filePath = path.join(folder, name); // complete path of the file
    fs.writeFileSync(filePath, text); // creates the file and writes the content
    console.log(`Created: ${name}`);
}

// readFile() displays the content of a file.
function readFile(name) {
    const filePath = path.join(folder, name);

    // Show a message instead of crashing if the file is missing.
    if (!fs.existsSync(filePath)) {
        console.log(`Error: ${name} does not exist.`);
        return;
    }

    console.log(fs.readFileSync(filePath, 'utf8')); // utf8 returns readable text
}

// updateFile() adds text at the end of an existing file.
function updateFile(name, text) {
    const filePath = path.join(folder, name);

    if (!fs.existsSync(filePath)) {
        console.log(`Error: ${name} does not exist.`);
        return;
    }

    fs.appendFileSync(filePath, text); // keeps the old content and adds the new text
    console.log(`Updated: ${name}`);
}

// If no command is entered, ask the user to type one.
if (!command) {
    console.log('Please type a command.');

// Example: node index.js create notes.txt "Hello"
} else if (command === 'create' && fileName) {
    createFile(fileName, content || ''); // empty string if no content

// Example: node index.js read notes.txt
} else if (command === 'read' && fileName) {
    readFile(fileName);

// Example: node index.js update notes.txt " World"
} else if (command === 'update' && fileName) {
    updateFile(fileName, content || '');

// Handles invalid commands or missing file names.
} else {
    console.log('Unknown command or missing file name.');
}