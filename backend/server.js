//import module
const express = require("express");
const cors = require("cors");
const path = require("path");
const sql = require("mssql");
const dbConfig = require("./db/dbConfig");

const app = express();

app.use(cors());
app.use(express.json());

// connect SQL 
sql.connect(dbConfig)
  .then(() => console.log("✅ Connected to FINALS"))
  .catch(err => console.error("❌ SQL Error:", err));

// events routes
app.get("/api/events", require("./routes/events/getEvents"));
app.post("/api/events", require("./routes/events/createEvent"));
app.put("/api/events/:id", require("./routes/events/updateEvent"));
app.delete("/api/events/:id", require("./routes/events/deleteEvent"));
app.put("/api/events/:id/status", require("./routes/events/setStatus"));

// misc routes
app.get("/api/history", require("./routes/misc/getHistory"));
app.get("/api/divisions", require("./routes/misc/getDivisions"));
app.get("/api/venues", require("./routes/misc/getVenues"));
app.get("/api/history-view", require("./routes/misc/getHistoryView"));


// serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Committee Event System running at http://localhost:${PORT}`);
});
