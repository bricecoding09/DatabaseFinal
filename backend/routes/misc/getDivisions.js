const sql = require("mssql");

module.exports = async (_req, res) => {
  try {
    const result = await new sql.Request().query(`
      SELECT * FROM Divisions
    `);
    res.json(result.recordset);
  } catch (err) {
    console.error("getDivisions error:", err);
    res.status(500).json({ error: err.message });
  }
};
