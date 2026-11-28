// NAME: YASMIEN GUILLERMO DE GUZMAN
// BLOCK: IV-BSIT-B
// ACTIVITY: N3 - UTILITY MODULES (fs, path)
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

// I create a deleteFile() to removes a file.
function deleteFile(name) {
    const filePath = path.join(folder, name); // to get the complete file path.

// I used existsSync() to check if the file exists.
// I used if to check if the file does not exist.
    if (!fs.existsSync(filePath)) {
        console.log(`Error: ${name} does not exist.`);
        return;
    }
// I used unlinkSync() to delete the file.
    fs.unlinkSync(filePath);
    console.log(`Deleted: ${name}`);
}

// I used listFiles() to displays every file in the files folder.
function listFiles() {
    const files = fs.readdirSync(folder);

// I used if to check if the folder is empty.
    if (files.length === 0) {
        console.log('No files found.');
        return;
    }

// I used forEach() to go through each file inside the folder one by one.
    files.forEach(file => {
// I used path.join() to get the complete path of each file.
        const filePath = path.join(folder, file);

        console.log(`Full path: ${filePath}`);
        console.log(`File name: ${path.basename(filePath)}`); // I used basename() to get only the file name.
        console.log(`Extension: ${path.extname(filePath)}`); // I used extname() to get the file extension, such as .txt.
        console.log(`Contents: ${fs.readFileSync(filePath, 'utf8')}`);  //I used readFileSync() to read the content of each file. allows the content to be displayed as readable text.
        console.log('--------------------');
    });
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

// Example: node index.js delete temp.txt
} else if (command === 'delete' && fileName) {
    deleteFile(fileName);

// Example: node index.js list
} else if (command === 'list') {
    listFiles();

// Handles invalid commands or missing file names.
} else {
    console.log('Unknown command or missing file name.');
}