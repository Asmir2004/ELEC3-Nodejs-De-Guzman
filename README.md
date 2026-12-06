# NAME: YASMIEN GUILLERMO DE GUZMAN

**BLOCK:** IV-BSIT B  
**COURSE:** ELEC 3 - Node.js

# SET 1 ACTIVITIES

## N1 - npm and package.json

**Description:**  
Project setup using npm and `package.json`.

**Folder:**  
[n1-setup](set1/n1-setup/)

**Screenshots:**

1. **Node.js and npm Version**
   
   ![node-npm-version](set1/n1-setup/screenshots/node-npm-version.png)

2. **npm Start**
   
   ![npm-start](set1/n1-setup/screenshots/npm-start.png)

3. **package.json**
   
   ![package-json](set1/n1-setup/screenshots/package-json.png)

### How to Run

Run the following commands from the root folder of the repository:

```bash
cd set1/n1-setup
npm install
npm start
```

---

## N2 - Node.js Modules

**Description:**  
A modular calculator using custom and built-in Node.js modules.

**Folder:**  
[n2-calculator](set1/n2-calculator/)

**Screenshots:**

1. **Calculator - Addition**
   
   ![calculator-add](set1/n2-calculator/screenshots/calculator-add.png)

2. **Calculator - Subtraction**
   
   ![calculator-subtract](set1/n2-calculator/screenshots/calculator-subtract.png)

3. **Calculator - Multiplication**
   
   ![calculator-multiply](set1/n2-calculator/screenshots/calculator-multiply.png)

4. **Calculator - Division**
   
   ![calculator-divide](set1/n2-calculator/screenshots/calculator-divide.png)

5. **Calculator - Average**
   
   ![calculator-average](set1/n2-calculator/screenshots/calculator-average.png)

6. **Error - Division by Zero**
   
   ![calculator-error-divide-zero](set1/n2-calculator/screenshots/calculator-error-divide-zero.png)

7. **Error - Unknown Operation**
   
   ![calculator-error-unknown-operation](set1/n2-calculator/screenshots/calculator-error-unknown-operation.png)

### How to Run

Run the following commands from the root folder of the repository:

```bash
cd set1/n2-calculator

node index.js add 12 8
node index.js subtract 12 8
node index.js multiply 12 8
node index.js divide 12 8
node index.js average 12 8 10
node index.js divide 5 0
node index.js power 2 3
```

---

## N3 - Utility Modules (fs and path)

**Description:**  
A file manager using Node.js built-in `fs` and `path` modules.

**Folder:**  
[n3-file-manager](set1/n3-file-manager/)

**Screenshots:**

1. **Create Text File**
   
   ![created-text-file](set1/n3-file-manager/screenshots/created%20text%20file.png)

2. **Read and Update Text File**
   
   ![read-and-update](set1/n3-file-manager/screenshots/read.png%20and%20update.png)

3. **Delete Text File**
   
   ![delete](set1/n3-file-manager/screenshots/delete.png)

4. **List Files**
   
   ![list](set1/n3-file-manager/screenshots/list.png)

### How to Run

Run the following commands from the root folder of the repository:

```bash
cd set1/n3-file-manager

node index.js create notes.txt "Hello"
node index.js read notes.txt
node index.js update notes.txt " World"
node index.js delete notes.txt
node index.js list
```
---


# SET 2 ACTIVITIES

## N4 - Basic HTTP Server

**Description:**  
A simple web server which uses the Node.js HTTP module. This allows for pages (such as Home, About and Contact) and even a 404 error message to be shown in response to client requests.

**Folder:**  
[Basic HTTP Server](set2/n4-server/)

**Screenshots:**

1. **Home page**
   
   ![Home](set2/n4-server/screenshots/N4_Screenshot1_Home.png)

2. **About page**
   
   ![About](set2/n4-server/screenshots/N4_Screenshot2_About.png)

3. **Contact Page**
   
   ![About](set2/n4-server/screenshots/N4_Screenshot3_Contact.png)

4. **404 Page**
   
   ![404](set2/n4-server/screenshots/N4_Screenshot4_404.png)

### How to Run

Go to Terminal(vscodium), New Terminal, and enter this prompt:

```bash
node set2/n4-server/index.js
```

---

## N5 - REST-style API

**Description:**  
A REST-style API using Node.js to perform basic Create, Read, Update and Delete  operations, including retrieving, adding, updating, and deleting data through HTTP requests.

**Folder:**  
[REST-style API](set2/n5-api/)

**Screenshots:**

1. **Get All**
   
   ![Get All](set2/n5-api/screenshots/N5_Screenshot1_Get_All.png)

2. **Get One**
   
   ![Get One](set2/n5-api/screenshots/N5_Screenshot2_Get_One.png)

3. **Get Not**
   
   ![Get Not](set2/n5-api/screenshots/N5_Screenshot3_Get_NotFound.png)

4. **Post**
   
   ![Post](set2/n5-api/screenshots/N5_Screenshot4_Post.png)

5. **Put**
   
   ![Put](set2/n5-api/screenshots/N5_Screenshot5_Put.png)

6. **Delete**
   
   ![Delete](set2/n5-api/screenshots/N5_Screenshot6_Delete.png)   

### How to Run

Go to Terminal(vscodium), New Terminal, and enter this prompt:

```bash
node set2/n5-api/index.js
```

---

## N6 - Middleware and API Testing

**Description:**  
A Node.js API using middleware to handle incoming requests, log server activities, and process Create, Read, Update and Delete operations. It also demonstrates API testing using different HTTP methods.

**Folder:**  
[Middleware and API Testing](set2/n6-middleware/)

**Screenshots:**

1. **Get_All**
   
   ![Get_All](set2/n6-middleware/screenshots/N6_Screenshot1_Get_All.png)

2. **Get_One**
   
   ![Get_One](set2/n6-middleware/screenshots/N6_Screenshot2_Get_One.png)

3. **Post**
   
   ![Post](set2/n6-middleware/screenshots/N6_Screenshot3_Post.png)

4. **Put**
   
   ![Put](set2/n6-middleware/screenshots/N6_Screenshot4_Put.png)

5. **Delete**
   
   ![Delete](set2/n6-middleware/screenshots/N6_Screenshot5_Delete.png)

6. **Logger**
   
   ![Logger](set2/n6-middleware/screenshots/N6_Screenshot6_Logger.png)


### How to Run

Go to Terminal(vscodium), New Terminal, and enter this prompt:

```bash
node set2/n6-middleware/index.js
```

---

**Repository:** [ELEC3-Nodejs-De-Guzman](https://github.com/Asmir2004/ELEC3-Nodejs-De-Guzman)