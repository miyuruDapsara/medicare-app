const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUsers,
  getUser,
  updateUser,
  updateRole,
  genarateResetToken,
  resetPassword,
  deleteUser,
} = require("../controller/UserController");

//middleware
const auth = require("../middlewares/auth");
const adminOnly = require("../middlewares/adminOnly");

// public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

//password reset
router.post("/reset-password", genarateResetToken);
router.post("/reset-password/:token", resetPassword);

//predictive  routes
router.use("/users", auth);

//admin-only routes
router.get("/users", adminOnly, getUsers);
router.put("/users/:id/role", adminOnly, updateRole);
router.delete("/users/:id", adminOnly, deleteUser);

//logged-in user routes
router.get("/:id", getUser);
router.put("/:id", updateUser);

module.exports = router;
