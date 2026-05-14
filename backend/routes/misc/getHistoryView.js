const sql = require("mssql");
  ``
module.exports = async (_req, res) => {
  try {
    const result = await new sql.Request().query(`
      SELECT * FROM HistorySummaryView ORDER BY ActionDate DESC
    `);

    res.json(result.recordset);
  } catch (err) {
    console.error("History VIEW error:", err);
    res.status(500).json({ error: err.message });
  }
};
