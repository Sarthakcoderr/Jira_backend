const Ticket = require("../models/Ticket");

// Create Ticket
exports.createTicket = async (req, res) => {
    try {
        const { title, description, priority, project, assignedTo } = req.body;

        const ticket = await Ticket.create({
            title,
            description,
            priority,
            project,
            assignedTo,
            createdBy: req.user._id
        });

        res.status(201).json(ticket);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Tickets by Project
exports.getTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find({ project: req.params.projectId })
            .populate("assignedTo", "name email")
            .populate("createdBy", "name email");

        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Ticket Status
exports.updateTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id);

        if (!ticket) {
            return res.status(404).json({ message: "Ticket not found" });
        }

        if (req.body.status) {
            ticket.status = req.body.status;
        }

        if (req.body.assignedTo !== undefined) {
            ticket.assignedTo = req.body.assignedTo || null;
        }

        await ticket.save();

        res.json(ticket);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getAllTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find();
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMyTickets = async (req, res) => {
    try {
        const tickets = await Ticket.find({
            assignedTo: req.user._id
        })
            .populate("assignedTo", "name email")
            .populate("createdBy", "name email");

        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};