const pool = require("../db");

exports.listCategories = async (req, res) => {
  const result = await pool.query("SELECT * FROM categories");
  res.render("category/list", { categories: result.rows });
};

exports.createCategoryForm = (req, res) => {
  res.render("category/form");
};

exports.createCategory = async (req, res) => {
  const { name, description } = req.body;
  await pool.query(
    "INSERT INTO categories (name, description) VALUES ($1, $2)",
    [name, description]
  );
  res.redirect("/categories");
};