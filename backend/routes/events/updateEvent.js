const sql = require("mssql");

module.exports = async (req, res) => {
  const id = req.params.id;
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
    q.input("EventID", sql.VarChar, id);
    q.input("EventName", sql.VarChar, b.EventName);
    q.input("EventDate", sql.Date, b.EventDate);
    q.input("Quota", sql.Int, b.Quota);
    q.input("Cost", sql.Int, b.Cost);
    q.input("Description", sql.VarChar, b.Description);
    q.input("DivisionID", sql.VarChar, b.DivisionID);
    q.input("VenueID", sql.VarChar, b.VenueID);
    q.input("Status", sql.VarChar, b.Status);

    const result = await q.query(`
      UPDATE Events
      SET EventName=@EventName,
          EventDate=@EventDate,
          Quota=@Quota,
          Cost=@Cost,
          Description=@Description,
          DivisionID=@DivisionID,
          VenueID=@VenueID,
          Status=@Status
      WHERE EventID=@EventID
    `);

    if (result.rowsAffected[0] === 0) {
      return res.json({ error: "Event not found." });
    }

    // trigger UPDATE
    res.json({ message: "Event updated successfully!" });
  } catch (err) {
    console.error("updateEvent error:", err);
    res.status(500).json({ error: err.message });
  }
};
