const db = require("./config/db");

async function test() {
  try {
    const [rows] = await db.query("SELECT 1 AS test");
    console.log(rows);
    process.exit();
  } catch (err) {
    console.error(err);
  }
}

test();