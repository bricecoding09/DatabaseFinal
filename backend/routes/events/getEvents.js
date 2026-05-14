const sql = require("mssql");

module.exports = async (req, res) => {
  const search = req.query.search || "";
  const status = req.query.status || "";

  try {
    const request = new sql.Request();
    request.input("Search", sql.VarChar, search);
    request.input("Status", sql.VarChar, status);

    const result = await request.execute("GetEvents");
    res.json(result.recordset);
  } catch (err) {
    console.error("getEvents error:", err);
    res.status(500).json({ error: err.message });
  }
};
