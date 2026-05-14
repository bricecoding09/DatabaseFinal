const sql = require("mssql");

module.exports = async (_req, res) => {
  try {
    const result = await new sql.Request().query(`
      SELECT TOP 50 * FROM History ORDER BY ActionDate DESC
    `);
    res.json(result.recordset);
  } catch (err) {
    console.error("getHistory error:", err);
    res.status(500).json({ error: err.message });
  }
};
