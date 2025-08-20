const express = require("express");
const router = express.Router();
const favoriteController = require("../controllers/favoriteController");
const authenticateToken = require("../middleware/authMiddleware"); 

router.post("/", authenticateToken, favoriteController.addFavorite);
router.delete("/", authenticateToken, favoriteController.removeFavorite);
router.get("/check", authenticateToken, favoriteController.checkFavorite);
router.get("/user/:userId", authenticateToken, favoriteController.getFavoritesByUser);

module.exports = router;

