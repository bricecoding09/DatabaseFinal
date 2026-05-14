const sql = require("mssql");

module.exports = async (req, res) => {
  const id = req.params.id;
  const { Status } = req.body;

  try {
    const q = new sql.Request();
    q.input("EventID", sql.VarChar, id);
    q.input("Status", sql.VarChar, Status);

    await q.query(`
      UPDATE Events SET Status=@Status WHERE EventID=@EventID
    `);

    res.json({ message: "Status updated!" });
  } catch (err) {
    console.error("setStatus error:", err);
    res.status(500).json({ error: err.message });
  }
};
