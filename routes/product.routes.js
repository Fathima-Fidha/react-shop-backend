const router = require("express").Router();
const controller = require("../controllers/product.controller");

router.get("/", controller.getProducts);
router.get("/images", controller.getProductImages);
module.exports = router;
