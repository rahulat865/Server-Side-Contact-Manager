# Contact Manager Backend API

A server-side contact management API built with **Node.js**, **Express**, and **MongoDB**. 

## Features

- Express server setup
- JSON request-body parsing
- MongoDB connection with Mongoose
- REST API routes for contacts
- Async controller handling with `express-async-handler`
- Centralized error-handling middleware
- Environment-based configuration with `dotenv`
- Development server support with Nodemon

## Technologies Used

- Node.js
- Express 5
- MongoDB
- Mongoose
- dotenv
- express-async-handler
- Nodemon

## Project Structure

```text
Contact Manager - II/
├── config/
│   └── db.js
├── controller/
│   └── contactController.js
├── middleware/
│   └── errorHandler.js
├── routes/
│   └── contactroutes.js
├── constants.js
├── server.js
├── package.json
└── .env
```

## Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) 18 or later
- MongoDB running locally, or a MongoDB Atlas connection
- npm

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/rahulat865/Server-Side-Contact-Manager.git
   ```

2. Move into the project directory:

   ```bash
   cd "Contact Manager - II"
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root:

   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/mycontacts-backend
   ```

   For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

## Running the Application

Start the server normally:

```bash
npm start
```

Start the server in development mode with automatic restarts:

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:5000
```

## API Endpoints

All contact endpoints use the following base URL:

```text
/api/contacts
```

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/contacts` | Get all contacts |
| POST | `/api/contacts` | Create a contact |
| GET | `/api/contacts/:id` | Get one contact |
| PUT | `/api/contacts/:id` | Update a contact |
| DELETE | `/api/contacts/:id` | Delete a contact |

### Create a Contact

**Request**

```http
POST http://localhost:5000/api/contacts
Content-Type: application/json
```

**Body**

```json
{
  "name": "Rahul",
  "email": "rahul@example.com",
  "phone": "9876543210"
}
```

The `name`, `email`, and `phone` fields are required.

### Get All Contacts

```http
GET http://localhost:5000/api/contacts
```

### Get a Single Contact

Replace `<contact-id>` with the MongoDB document ID:

```http
GET http://localhost:5000/api/contacts/<contact-id>
```

### Update a Contact

```http
PUT http://localhost:5000/api/contacts/<contact-id>
Content-Type: application/json
```

Example body:

```json
{
  "name": "Rahul Raj",
  "email": "rahul.raj@example.com",
  "phone": "9876543210"
}
```

### Delete a Contact

```http
DELETE http://localhost:5000/api/contacts/<contact-id>
```

## Error Handling

The application uses centralized error handling through `middleware/errorHandler.js`.

Expected status codes include:

- `200` — Request completed successfully
- `201` — Resource created successfully
- `400` — Invalid request or missing required fields
- `404` — Contact or route not found
- `500` — Internal server error

## Testing the API

You can test the endpoints with:

- Postman
- Thunder Client
- Insomnia
- `curl`

Example using `curl`:

```bash
curl http://localhost:5000/api/contacts
```

## Development Flow

The project follows the basic Express API flow covered in the tutorial:

```text
Client request
    ↓
Express route
    ↓
Controller
    ↓
Mongoose model
    ↓
MongoDB
    ↓
JSON response
```

`server.js` creates the Express application and registers middleware. The routes in `routes/contactroutes.js` forward requests to the controller functions in `controller/contactController.js`. The database connection is managed by `config/db.js`.

## Planned Improvements

- Add the Contact Mongoose model
- Persist contacts in MongoDB
- Complete all CRUD controller operations
- Validate email addresses and MongoDB IDs
- Return `404` responses for missing contacts
- Add automated API tests
- Hide stack traces in production responses
- Add authentication and user-specific contacts

## License

This project is intended for learning and development purposes.
