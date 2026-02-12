const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const User = require("../models/User");

router.get("/", protect, async (req, res) => {
    const users = await User.find().select("name email role");
    res.json(users);
});

module.exports = router;