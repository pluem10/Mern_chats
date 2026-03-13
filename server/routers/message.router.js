const express = require("express");
const router = express.Router();
const {
  getUserForSidebar,
  sendMessage,
  getMessage,
} = require("../controllers/message.controller");
const { protectedRoute } = require("../middlewares/auth.middleware");

//localhost:5000/api/v1/message/users
router.get("/users", protectedRoute, getUserForSidebar);
//localhost:5000/api/v1/message/:id
router.get("/:id", protectedRoute, getMessage);
//localhost:5000/api/v1/message/send/:id
router.post("/send/:id", protectedRoute, sendMessage);

module.exports = router;
