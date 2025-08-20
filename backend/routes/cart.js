const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");
const authenticateToken = require("../middleware/authMiddleware");

router.post("/", authenticateToken, cartController.addToCart);
router.delete("/", authenticateToken, cartController.removeFromCart);
router.get("/check", authenticateToken, cartController.checkCart);
router.get("/user/:userId", authenticateToken, cartController.getCartByUser);

module.exports = router;