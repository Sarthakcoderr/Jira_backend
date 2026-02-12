const Project = require("../models/Project");

// Create Project (Admin)
exports.createProject = async (req, res) => {
    try {
        const { name, description, members } = req.body;

        const project = await Project.create({
            name,
            description,
            members,
            createdBy: req.user._id
        });

        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Projects
exports.getProjects = async (req, res) => {
    try {
        const projects = await Project.find()
            .populate("members", "name email role")
            .populate("createdBy", "name email");

        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        res.json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};