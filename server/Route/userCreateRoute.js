const express = require("express");
const router = express.Router();
const {
  handleLogoin,
  handleCreateUser,
  handleGetUsers,
  upload,
  viewProtectedFile,  
  handleForgotPassword, 
  handleCheckEmail
} = require("../controller/userController");
const { authenticateToken, requireRole } = require("../middleware/authMiddleware");

router.get("/users", authenticateToken, requireRole("admin"), handleGetUsers);

router.post(
  "/users",
  handleCreateUser
);

// router.get("/view/:email/:type", viewProtectedFile);
router.post("/userlogin", handleLogoin);

router.put("/forgotpassword", handleForgotPassword)
router.post("/verifyEmail", handleCheckEmail)

module.exports = router;
