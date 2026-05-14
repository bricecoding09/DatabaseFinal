const sql = require("mssql");

module.exports = async (req, res) => {
  const b = req.body;

  try {
    const check = await new sql.Request()
      .input("DivisionID", sql.VarChar, b.DivisionID)
      .input("VenueID", sql.VarChar, b.VenueID)
      .query(`
        SELECT
          (SELECT COUNT(*) FROM Divisions WHERE DivisionID=@DivisionID) AS DivExists,
          (SELECT COUNT(*) FROM Venue     WHERE VenueID=@VenueID)     AS VenueExists
      `);

    const { DivExists, VenueExists } = check.recordset[0];

    if (!DivExists) {
      return res.json({ error: "Invalid DivisionID. Please use existing division like D01-D07." });
    }
    if (!VenueExists) {
      return res.json({ error: "Invalid VenueID. Please use existing venue like V01-V07." });
    }

    const q = new sql.Request();
    q.input("EventID", sql.VarChar, b.EventID);
    q.input("EventName", sql.VarChar, b.EventName);
    q.input("EventDate", sql.Date, b.EventDate);
    q.input("Quota", sql.Int, b.Quota);
    q.input("Cost", sql.Int, b.Cost);
    q.input("Description", sql.VarChar, b.Description);
    q.input("DivisionID", sql.VarChar, b.DivisionID);
    q.input("VenueID", sql.VarChar, b.VenueID);
    q.input("Status", sql.VarChar, b.Status);

    await q.query(`
      INSERT INTO Events
      (EventID, EventName, EventDate, Quota, Cost, Description, DivisionID, VenueID, Status)
      VALUES
      (@EventID, @EventName, @EventDate, @Quota, @Cost, @Description, @DivisionID, @VenueID, @Status)
    `);

    // trigger INSERT 
    res.json({ message: "Event created successfully!" });
  } catch (err) {
    console.error("createEvent error:", err);
    res.status(500).json({ error: err.message });
  }
};
