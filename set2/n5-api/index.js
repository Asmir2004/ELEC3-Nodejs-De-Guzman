// NAME: YASMIEN GUILLERMO DE GUZMAN
// SECTION: IV-BSIT-B
// ACTIVITY: N5 - REST-style API
// DATE: DECEMBER 5, 2026

// I used require('http') to load the built-in http module.
const http = require('http');

// I created a students array to store the data.
let students = [
  { id: 1, name: 'Yasmien Guillermo De Guzman', course: 'IV-BSIT-B' },
  { id: 2, name: 'Jasmine DL. Santos', course: 'IV-BSIT-B' },
  { id: 3, name: 'Ian S. Derilo', course: 'IV-BSIT-B' }
];

// I created a server using http.createServer.
// I used req for the request from the client and res for the response
const server = http.createServer((req, res) => {
// I used split('/') to break the URL into parts.
  const parts = req.url.split('/');
  const id = Number(parts[3]);


// I used if to check if the method is GET and the URL is exactly /api/students
  if (req.method === 'GET' && req.url === '/api/students') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(students));

// I used else if to check if the method is GET, the URL starts with /api/students, and there is an id after it
// This is for GET /api/students/:id, which returns one student
  } else if (req.method === 'GET' && parts[1] === 'api' && parts[2] === 'students' && parts[3]) {

// I used find() to look for the student whose id matches the id in the URL. This is for getting that one student
    const student = students.find(s => s.id === id);
    if (student) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(student));

// I used else for when the id does not exist
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json'});
      res.end(JSON.stringify({ message: 'Student not found' }));
    }

// I used else for handling routes that are not in my API
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json'});
    res.end(JSON.stringify({ message: 'Route not found' }));
  }
});


// I used server.listen on port 3000. This is for making the server wait for requests
server.listen(3000, () => {
  console.log('Server running on port 3000');
});