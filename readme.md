npm init
npm i express
npm install nodemon --save-dev
nodemon index.js


REST API -JSON

GET /users - renders html

GET /api/users-List all users

//    /api/users/:id    dynamic path parameters
GET /api/users/1 -Get user with id 1
GET /api/users/2 - Get the user with id 2

POST /api/users -Create new user

PATCH /api/users/id - Edit the user with ID 1

DELETE /api/users/1 - Delete the user with id 1


Fake data source- https://www.mockaroo.com/

Postman - Utility tool for API documentation and testing


rm -rf .git    -> command to remove .git from folder


Middleware:

Runs on every request and response

Middleware functions are functions that have access to the request object (req) , the response object(res), and the next middleware function in the application request response cycle.

- Execute any code
- Make changes to req and res object
- End the request-response cycle
- Call the next middleware function in the stack


