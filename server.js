const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Sample in-memory data. It resets when the server restarts.
let events = [
  { id: 1, customerName: "Ananya", eventType: "Wedding", eventDate: "2027-01-18", location: "Salem" },
  { id: 2, customerName: "Karthik", eventType: "Birthday", eventDate: "2027-02-05", location: "Erode" }
];
let nextId = 3;

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the PoP N Party Events REST API",
    endpoints: [
      "GET /api/events",
      "GET /api/events/:id",
      "POST /api/events",
      "PUT /api/events/:id",
      "DELETE /api/events/:id"
    ]
  });
});

// GET all events
app.get("/api/events", (req, res) => {
  res.status(200).json({ success: true, count: events.length, data: events });
});

// GET one event
app.get("/api/events/:id", (req, res) => {
  const event = events.find(item => item.id === Number(req.params.id));
  if (!event) {
    return res.status(404).json({ success: false, message: `Event with ID ${req.params.id} was not found` });
  }
  res.status(200).json({ success: true, data: event });
});

// POST a new event
app.post("/api/events", (req, res) => {
  const { customerName, eventType, eventDate, location } = req.body;
  if (!customerName || !eventType || !eventDate || !location) {
    return res.status(400).json({
      success: false,
      message: "customerName, eventType, eventDate and location are required"
    });
  }

  const newEvent = { id: nextId++, customerName, eventType, eventDate, location };
  events.push(newEvent);
  res.status(201).json({ success: true, message: "Event created successfully", data: newEvent });
});

// PUT (replace) an event
app.put("/api/events/:id", (req, res) => {
  const index = events.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ success: false, message: `Event with ID ${req.params.id} was not found` });
  }

  const { customerName, eventType, eventDate, location } = req.body;
  if (!customerName || !eventType || !eventDate || !location) {
    return res.status(400).json({
      success: false,
      message: "customerName, eventType, eventDate and location are required"
    });
  }

  events[index] = { id: Number(req.params.id), customerName, eventType, eventDate, location };
  res.status(200).json({ success: true, message: "Event updated successfully", data: events[index] });
});

// DELETE an event
app.delete("/api/events/:id", (req, res) => {
  const index = events.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ success: false, message: `Event with ID ${req.params.id} was not found` });
  }

  const deletedEvent = events.splice(index, 1)[0];
  res.status(200).json({ success: true, message: "Event deleted successfully", data: deletedEvent });
});

// Invalid JSON handler
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ success: false, message: "Invalid JSON body" });
  }
  next(err);
});

// Unknown route handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`PoP N Party API is running at http://localhost:${PORT}`);
});
