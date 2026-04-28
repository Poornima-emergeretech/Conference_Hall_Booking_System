const sql = require("mssql");

const config = {
  server: "ECS-Poornima\\SQLEXPRESS",
  database: "ConferenceHallDB",
  options: {
    trustServerCertificate: true
  }
};

async function connectDB() {
  try {
    await sql.connect(config);
    console.log("Connected to SQL Server");
  } catch (err) {
    console.log("Database connection failed");
    console.log(err);
  }
}

module.exports = { sql, connectDB };