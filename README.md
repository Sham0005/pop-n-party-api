# PoP N Party — REST API with Express

UpStartInterns Full Stack Development — Task 02.

A simple REST API for managing event bookings. It uses Express and temporary in-memory data (records reset when the server restarts).

## Requirements
- GET, POST, PUT and DELETE routes
- JSON request and response bodies
- `404 Not Found` for missing records
- `400 Bad Request` for missing required fields or invalid JSON

## Prerequisites
Install Node.js (LTS version recommended). npm is included with Node.js.

## Run locally
1. Open this folder in VS Code.
2. Open Terminal → New Terminal.
3. Run `npm install`.
4. Run `npm start`.
5. Visit `http://localhost:3000`.

Keep the terminal running while testing.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/events` | Get all events |
| GET | `/api/events/:id` | Get one event |
| POST | `/api/events` | Create an event |
| PUT | `/api/events/:id` | Update an event |
| DELETE | `/api/events/:id` | Delete an event |

## Test with Postman

Base URL: `http://localhost:3000`

### GET all events
`GET http://localhost:3000/api/events`

### POST an event
`POST http://localhost:3000/api/events`

Choose Body → raw → JSON:

```json
{
  "customerName": "Sham",
  "eventType": "Corporate Event",
  "eventDate": "2027-03-15",
  "location": "Salem"
}
```

Expected status: `201 Created`.

### PUT an event
`PUT http://localhost:3000/api/events/1`

Body → raw → JSON:

```json
{
  "customerName": "Sham Sundhar",
  "eventType": "Wedding",
  "eventDate": "2027-04-10",
  "location": "Salem"
}
```

Expected status: `200 OK`.

### DELETE an event
`DELETE http://localhost:3000/api/events/1`

Expected status: `200 OK`.

### Test a missing record
`GET http://localhost:3000/api/events/999`

Expected status: `404 Not Found` with a JSON error message.

## Note
This beginner version uses an in-memory array instead of a database to keep the task small and easy to run. Restarting the server restores the two sample events.
