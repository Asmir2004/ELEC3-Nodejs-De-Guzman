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

// I created getBody() to read the JSON body of a POST or PUT request.
// I used JSON.parse() to change the text into an object.
// I used try and catch so the server will not crash if the JSON is invalid.
function getBody(req, callback) {
  let body = '';
  req.on('data', chunk => { body += chunk.toString(); });
  req.on('end', () => {
    try {
      callback(null, JSON.parse(body));
    } catch (error) {
      callback(error, null);
    }
  });
}

// I created a server using http.createServer.
// I used req for the request from the client and res for the response.
const server = http.createServer((req, res) => {

  // I used split('/') to break the URL into parts.
  const parts = req.url.split('/');
  const id = Number(parts[3]);

  // I used GET /api/students to returns all students
  if (req.method === 'GET' && req.url === '/api/students') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(students));

  // I used GET /api/students/:id to returns one student
  } else if (req.method === 'GET' && parts[1] === 'api' && parts[2] === 'students' && parts[3]) {
    const student = students.find(s => s.id === id);
    if (student) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(student));
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Student not found' }));
    }

  // I used POST /api/students to adds a new student
  } else if (req.method === 'POST' && req.url === '/api/students') {
    getBody(req, (error, data) => {
      // 400 means Bad Request.
      if (error) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Invalid JSON body' }));
        return;
      }

      // I used Math.max() with ...students.map() to find the highest id, then added 1.
      const newStudent = {
        id: Math.max(...students.map(s => s.id)) + 1,
        name: data.name,
        course: data.course
      };
      // I used push() to add the new student at the end of the array.
      students.push(newStudent);
      // 201 means Created, because a new student was made.
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(newStudent));
    });

  // I used PUT /api/students/:id to updates an existing student
  } else if (req.method === 'PUT' && parts[1] === 'api' && parts[2] === 'students' && parts[3]) {
    getBody(req, (error, data) => {
      if (error) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Invalid JSON body' }));
        return;
      }

      // I used findIndex() to get the position of the student. It returns -1 if there is none.
      const index = students.findIndex(s => s.id === id);
      if (index === -1) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Student not found' }));
      } else {
        // I used ... (spread) to keep the old values, replace them with the new data,
        // and keep the original id so the body cannot change it.
        students[index] = { ...students[index], ...data, id: id };
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(students[index]));
      }
    });

  // I used DELETE /api/students/:id to removes a student
  } else if (req.method === 'DELETE' && parts[1] === 'api' && parts[2] === 'students' && parts[3]) {
    const index = students.findIndex(s => s.id === id);
    if (index === -1) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Student not found' }));
    } else {
      // I used splice(index, 1) to remove one student at that position.
      students.splice(index, 1);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Student deleted' }));
    }

  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Route not found' }));
  }
});

// I used server.listen on port 3000. This is for making the server wait for requests.
server.listen(3000, () => {
  console.log('Server running on port 3000');
});

// EXPLANATION
// In this activity I made a REST-style API for students using only the built-in http module.
// req.method tells which action the client wants (GET, POST, PUT, DELETE).
// GET reads data, POST creates (201), PUT updates, and DELETE removes. A missing id gives a 404 JSON message.
// I used getBody() so POST and PUT do not repeat the same code for reading the JSON body.
// Every response is JSON with the correct status code and Content-Type.