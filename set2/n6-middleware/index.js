// NAME: YASMIEN GUILLERMO DE GUZMAN
// SECTION: IV-BSIT-B
// ACTIVITY: N6 - Middleware and API Testing
// DATE: DECEMBER 5, 2026

// I used require('http') to load the built-in http module.
const http = require('http');

let students = [
  { id: 1, name: 'Yasmien Guillermo De Guzman', course: 'IV-BSIT-B' },
  { id: 2, name: 'Jasmine DL. Santos', course: 'IV-BSIT-B' },
  { id: 3, name: 'Ian S. Derilo', course: 'IV-BSIT-B' }
];

// I created getBody() to read the JSON body of a POST or PUT request.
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

// I created logger() to show the method, URL, and date/time of every request in the terminal.
function logger(req, res, next) {
  console.log(`${req.method} ${req.url} - ${new Date().toLocaleString()}`);
  next();
}

// I created jsonMiddleware() to set the Content-Type to application/json for all responses.
function jsonMiddleware(req, res, next) {
  res.setHeader('Content-Type', 'application/json');
  next();
}

// I created handleRoutes() to hold all my routes. This runs after both middleware.
function handleRoutes(req, res) {
  const parts = req.url.split('/');
  const id = Number(parts[3]);

// This GET to return all students
  if (req.method === 'GET' && req.url === '/api/students') {
    res.writeHead(200);
    res.end(JSON.stringify(students));

// This GET to return one student
  } else if (req.method === 'GET' && parts[1] === 'api' && parts[2] === 'students' && parts[3]) {
    const student = students.find(s => s.id === id);
    if (student) {
      res.writeHead(200);
      res.end(JSON.stringify(student));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ message: 'Student not found' }));
    }

// This POST to add a new student
  } else if (req.method === 'POST' && req.url === '/api/students') {
    getBody(req, (error, data) => {
      // 400 means Bad Request.
      if (error) {
        res.writeHead(400);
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
// 201 means Created.
      res.writeHead(201);
      res.end(JSON.stringify(newStudent));
    });

// This PUT to update an existing student
  } else if (req.method === 'PUT' && parts[1] === 'api' && parts[2] === 'students' && parts[3]) {
    getBody(req, (error, data) => {
      if (error) {
        res.writeHead(400);
        res.end(JSON.stringify({ message: 'Invalid JSON body' }));
        return;
      }

// I used findIndex() to get the position of the student. It returns -1 if there is none.
      const index = students.findIndex(s => s.id === id);
      if (index === -1) {
        res.writeHead(404);
        res.end(JSON.stringify({ message: 'Student not found' }));
      } else {
// I used ... (spread) to keep the old values, replace them with the new data,
// and keep the original id so the body cannot change it.
        students[index] = { ...students[index], ...data, id: id };
        res.writeHead(200);
        res.end(JSON.stringify(students[index]));
      }
    });

// This DELETE to remove a student
  } else if (req.method === 'DELETE' && parts[1] === 'api' && parts[2] === 'students' && parts[3]) {
    const index = students.findIndex(s => s.id === id);
    if (index === -1) {
      res.writeHead(404);
      res.end(JSON.stringify({ message: 'Student not found' }));
    } else {

      students.splice(index, 1);
      res.writeHead(200);
      res.end(JSON.stringify({ message: 'Student deleted' }));
    }


  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ message: 'Route not found' }));
  }
}

// I created a server using http.createServer.
// Every request goes through logger first, then jsonMiddleware, then handleRoutes.
const server = http.createServer((req, res) => {
  logger(req, res, () => {
    jsonMiddleware(req, res, () => {
      handleRoutes(req, res);
    });
  });
});


server.listen(3000, () => {
  console.log('Server running on port 3000');
});


// EXPLANATION
// In this activity I added two middleware functions to my students API: logger() and jsonMiddleware().
// Middleware is a function that runs after the server receives a request and before the route handler.
// logger() prints the method, URL, and date/time in the terminal, then calls next().
// jsonMiddleware() sets the Content-Type to application/json once, so my routes no longer repeat it.
// Because both middleware call next(), the request continues to handleRoutes() and gets a response.