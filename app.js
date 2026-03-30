const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

const indexRouter = require("./routes/index");
const categoryRoutes = require("./routes/categoryRoutes");
const itemRoutes = require("./routes/itemRoutes");

app.use("/", indexRouter);
app.use("/categories", categoryRoutes);
app.use("/items", itemRoutes);

app.listen(3000, () => console.log("Server running"));