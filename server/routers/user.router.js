const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const { protectedRoute } = require("../middlewares/auth.middleware");
//localhost:5000/api/v1/user/register
router.post("/register", userController.register);
router.post("/login", userController.login);
router.post("/logout", userController.logOut);
//localhost:5000/api/v1/user/update-profile
router.put("/update-profile", protectedRoute, userController.updateProfile);
//localhost:5000/api/v1/user/check
router.get("/check", protectedRoute, userController.checkAuth);
module.exports = router;
