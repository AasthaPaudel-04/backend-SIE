var express = require("express");
const { verifyUserController } = require("../controller/indexController");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
var router = express.Router();

router.get("/", function (req, res, next) {

  res.json({
    message: "Welcome to Quiz API",
    status: "Server is running",
    version: "1.0.0",
    endpoints: {
      auth: "/api/verify/me",
      questions: "/api/questions/set/list", 
      users: "/users",
      admin: "/api/admin"
    }
  });
});

router.get("/testing", function (req, res, next) {
  res.json({
    name: "John Doe",
    age: 30,
    tech: ["JavaScript", "Node.js", "Express"],
  });
});

router.get("/api/verify/me", validateTokenMiddleware, verifyUserController);

module.exports = router;