const sql = require("mssql");

module.exports = async (req, res) => {
  const id = req.params.id;

  try {
    const q = new sql.Request();
    q.input("EventID", sql.VarChar, id);

    const result = await q.query(`
      DELETE FROM Events WHERE EventID=@EventID
    `);

    if (result.rowsAffected[0] === 0) {
      return res.json({ error: "Event not found." });
    }

    // trigger DELETE 
    res.json({ message: "Event deleted successfully!" });
  } catch (err) {
    console.error("deleteEvent error:", err);
    res.status(500).json({ error: err.message });
  }
};
