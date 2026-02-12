const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
    createTicket,
    getTickets,
    updateTicket,
    getAllTickets,
    getMyTickets
} = require("../controllers/ticketController");

router.post("/", protect, createTicket);
router.get("/my", protect, getMyTickets);
router.get("/:projectId", protect, getTickets);
router.put("/:id", protect, updateTicket);
router.get("/", protect, getAllTickets);

module.exports = router;