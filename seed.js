const pool = require("./db");

async function seed() {
  await pool.query("DELETE FROM items");
  await pool.query("DELETE FROM categories");

  const cat = await pool.query(
    "INSERT INTO categories (name) VALUES ('Electronics') RETURNING id"
  );

  await pool.query(
    "INSERT INTO items (name, price, quantity, category_id) VALUES ($1, $2, $3, $4)",
    ["Laptop", 5000, 10, cat.rows[0].id]
  );

  console.log("Data inserted");
}

seed();