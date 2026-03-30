const router = require("express").Router();
const controller = require("../controllers/categoryController");

router.get("/", controller.listCategories);
router.get("/new", controller.createCategoryForm);
router.post("/new", controller.createCategory);
router.get("/:id", controller.getCategory);
router.get("/:id/edit", controller.updateCategoryForm);
router.post("/:id/edit", controller.updateCategory);
router.post("/:id/delete", controller.deleteCategory);

module.exports = router;