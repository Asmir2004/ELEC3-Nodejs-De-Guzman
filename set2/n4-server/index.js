// NAME: YASMIEN GUILLERMO DE GUZMAN
// SECTION: IV-BSIT-B
// ACTIVITY: N4 - BASIC HTTP SERVER
// DATE: DECEMBER 5, 2026


// I used the http module to create a basic HTTP server
const http = require('http');

// I created a server to handle requests from the browser.
const server = http.createServer((req, res) => {

// I used req.url to check which page the user wants to visit
  if (req.url === '/') {
// This is for sending a successful response to the homepage of browser
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('Yasmien Guillermo De Guzman - IV-BSIT-B');

// I used else if to check if the user visits the about page.
  } else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html'});
// This is for displaying a short introduction about my role in LIGTAS.
    res.end('Hi! Im Yasmien Guillermo De Guzman your mapper at LIGTAS web-app');

// I used another else if to check if the user visits the contact page.
  } else if (req.url === '/contact') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('Yasmien Guillermo De Guzman - yasmiendeguzman@gmail.com');

// I used else to handle URLs that do not match the available pages.
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html'});
    res.end('Page not found');
  }
});

// I used listen() to start the server on port 8000.
server.listen(8000, () => {
  console.log('Server running on port 8000');
});


// My program shows how a basic HTTP server works.
// I used the Node.js HTTP module to create a basic HTTP server.
// I created different routes for the homepage, about page, and contact page.
// I used if, else if, and else statements to check the requested URL and send the appropriate responses using writeHead() and end().
// Finally, I used server.listen() to run the server on port 8000 and allow users to access the available pages.