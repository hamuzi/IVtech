const express = require("express");

const loginController = require("../controllers/loginController");
const { authenticateToken } = require("../middleware/authMiddleware");

const router = express.Router();

/* POST /login - authenticate a user and return a JWT token. */
router.post("/login", loginController.login);

/* GET /userInfo - return the authenticated user profile. */
router.get("/userInfo", authenticateToken, loginController.getUserInfo);

module.exports = router;
