import express from "express";
import pg from "pg";

const app = express();
const port = 3000;
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

app.get("/profiles", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT name, age FROM profiles WHERE name = $1",
      ["john"]
    );
    return res.status(200).json({ data: result.rows[0] });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});